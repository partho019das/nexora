"use client";

import React, { useState } from "react";
import { Button, Card } from "@heroui/react";
import { useSession } from "@/lib/auth-client";
import { creatcompany } from "@/lib/action/company";

const INITIAL_COMPANY_FORM = {
  companyName: "",
  industry: "Technology",
  websiteUrl: "",
  location: "",
  employeeCount: "1-10 employees",
  description: "",
};

export default function CompanyProfile() {
  const { data: session } = useSession();

  // Core State
  const [company, setCompany] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState(INITIAL_COMPANY_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Auxiliary Upload States
  const [logoUrl, setLogoUrl] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  // Client side ImgBB Upload Handler
  const handleLogoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        logo: "File size exceeds 5MB limit",
      }));
      return;
    }

    setErrors((prev) => ({ ...prev, logo: "" }));

    const apiKey = process.env.NEXT_PUBLIC_IMAGE_UPLOAD_API;
    if (!apiKey) {
      setErrors((prev) => ({
        ...prev,
        logo: "ImgBB API key is missing",
      }));
      return;
    }

    try {
      setIsUploading(true);

      const uploadFormData = new FormData();
      uploadFormData.append("image", file);

      const res = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
        method: "POST",
        body: uploadFormData,
      });

      const data = await res.json();
      if (!res.ok || !data?.success) {
        throw new Error(data?.error?.message || "Image upload failed");
      }

      const uploadedUrl = data.data.display_url || data.data.url;
      setLogoUrl(uploadedUrl);
    } catch (error) {
      console.error("ImgBB upload error:", error);
      setErrors((prev) => ({
        ...prev,
        logo: "Failed to upload logo image",
      }));
    } finally {
      setIsUploading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!formData.companyName.trim()) {
      nextErrors.companyName = "Company name is required";
    }
    if (!formData.location.trim()) {
      nextErrors.location = "Location is required";
    }
    if (!formData.description.trim()) {
      nextErrors.description = "Brief description is required";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting || isUploading) return;
    if (!validateForm()) return;

    const normalizedWebsite = formData.websiteUrl.trim()
      ? formData.websiteUrl.trim().startsWith("http")
        ? formData.websiteUrl.trim()
        : `https://${formData.websiteUrl.trim()}`
      : "";

    const companyPayload = {
      ownerId: session?.user?.id,
      companyName: formData.companyName.trim(),
      industry: formData.industry,
      websiteUrl: normalizedWebsite,
      location: formData.location.trim(),
      employeeCount: formData.employeeCount,
      companyLogo: logoUrl,
      description: formData.description.trim(),
    };

    try {
      setIsSubmitting(true);
      setErrors((prev) => ({ ...prev, submit: "" }));

      const data = await creatcompany(companyPayload);

      setCompany({
        ...companyPayload,
        _id: data?.insertedId || data?._id || Date.now(),
      });
      setIsEditing(false);
    } catch (error) {
      console.error("Save company error:", error);
      setErrors((prev) => ({
        ...prev,
        submit: error?.message || "Failed to save company",
      }));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl p-6 text-slate-100">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">My Company</h1>
          <p className="text-sm text-slate-400">
            Manage your company details and logo.
          </p>
        </div>

        <Button
          onPress={() => setIsEditing((prev) => !prev)}
          className="rounded-xl bg-white px-5 font-medium text-slate-950 hover:bg-slate-200"
        >
          {isEditing ? "Close Form" : company ? "Edit Company" : "Add Company"}
        </Button>
      </div>

      {/* Saved Company Preview */}
      {company && !isEditing && (
        <Card className="mb-6 border border-slate-800 bg-[#0b0f1d] p-6 text-slate-100">
          <div className="flex items-center gap-4">
            {company.companyLogo && (
              <img
                src={company.companyLogo}
                alt={company.companyName}
                className="h-14 w-14 rounded-xl object-cover"
              />
            )}
            <div>
              <h2 className="text-lg font-semibold text-white">
                {company.companyName}
              </h2>
              <p className="text-sm text-slate-400">
                {company.industry} • {company.employeeCount} • {company.location}
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm text-slate-300">{company.description}</p>
        </Card>
      )}

      {/* Company Form with ImgBB Logo Upload */}
      {(isEditing || !company) && (
        <Card className="border border-slate-800 bg-[#0b0f1d] text-slate-100 shadow-2xl">
          <Card.Header className="border-b border-slate-800/90 px-6 py-5">
            <Card.Title className="text-xl font-semibold text-white">
              Register New Company
            </Card.Title>
          </Card.Header>

          <Card.Content className="p-6">
            <form
              id="company-profile-form"
              onSubmit={handleSubmit}
              noValidate
              className="space-y-6"
            >
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Company Name
                  </label>
                  <input
                    name="companyName"
                    type="text"
                    value={formData.companyName}
                    onChange={handleChange}
                    placeholder="e.g. Acme Corp"
                    className="w-full rounded-xl border border-slate-800 bg-[#13192e] px-4 py-2.5 text-sm text-white outline-none focus:border-indigo-400"
                  />
                  {errors.companyName && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {errors.companyName}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Industry / Category
                  </label>
                  <select
                    name="industry"
                    value={formData.industry}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-800 bg-[#13192e] px-4 py-2.5 text-sm text-white outline-none focus:border-indigo-400"
                  >
                    <option value="Technology" className="bg-[#0b0f1d]">
                      Technology
                    </option>
                    <option value="Design" className="bg-[#0b0f1d]">
                      Design
                    </option>
                    <option value="Marketing" className="bg-[#0b0f1d]">
                      Marketing
                    </option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Website URL
                  </label>
                  <div className="flex overflow-hidden rounded-xl border border-slate-800 bg-[#13192e]">
                    <span className="flex items-center border-r border-slate-800 bg-[#0e1324] px-3.5 text-sm text-slate-400">
                      https://
                    </span>
                    <input
                      name="websiteUrl"
                      type="text"
                      value={formData.websiteUrl}
                      onChange={handleChange}
                      placeholder="www.company.com"
                      className="w-full bg-transparent px-3.5 py-2.5 text-sm text-white outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Location
                  </label>
                  <input
                    name="location"
                    type="text"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="City, Country"
                    className="w-full rounded-xl border border-slate-800 bg-[#13192e] px-4 py-2.5 text-sm text-white outline-none focus:border-indigo-400"
                  />
                  {errors.location && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {errors.location}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Employee Count Range
                  </label>
                  <select
                    name="employeeCount"
                    value={formData.employeeCount}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-800 bg-[#13192e] px-4 py-2.5 text-sm text-white outline-none focus:border-indigo-400"
                  >
                    <option value="1-10 employees" className="bg-[#0b0f1d]">
                      1-10 employees
                    </option>
                    <option value="11-50 employees" className="bg-[#0b0f1d]">
                      11-50 employees
                    </option>
                    <option value="51-200 employees" className="bg-[#0b0f1d]">
                      51-200 employees
                    </option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Company Logo
                  </label>
                  <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-slate-700 bg-[#13192e] px-4 py-2.5 hover:border-indigo-400">
                    {logoUrl ? (
                      <img
                        src={logoUrl}
                        alt="Uploaded logo"
                        className="h-9 w-9 rounded-lg object-cover"
                      />
                    ) : (
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0b0f1d] text-slate-300">
                        ↑
                      </span>
                    )}
                    <span className="text-xs text-slate-200">
                      {isUploading
                        ? "Uploading to ImgBB..."
                        : logoUrl
                          ? "Logo uploaded (Click to change)"
                          : "Upload image (PNG, JPG up to 5MB)"}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLogoUpload}
                      className="hidden"
                    />
                  </label>
                  {errors.logo && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.logo}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Brief Description
                </label>
                <textarea
                  name="description"
                  rows={4}
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Tell us about your company's mission and culture..."
                  className="w-full rounded-xl border border-slate-800 bg-[#13192e] p-4 text-sm text-white outline-none focus:border-indigo-400"
                />
                {errors.description && (
                  <p className="mt-1.5 text-xs text-rose-400">
                    {errors.description}
                  </p>
                )}
              </div>

              {errors.submit && (
                <p className="text-sm text-rose-400">{errors.submit}</p>
              )}
            </form>
          </Card.Content>

          <Card.Footer className="flex justify-end gap-3 border-t border-slate-800/90 px-6 py-4">
            <Button
              type="button"
              variant="ghost"
              onPress={() => setIsEditing(false)}
              className="rounded-xl border border-slate-700 bg-[#13192e] px-5 text-slate-200"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              form="company-profile-form"
              isDisabled={isSubmitting || isUploading}
              className="rounded-xl bg-white px-6 font-medium text-slate-950 hover:bg-slate-200"
            >
              {isSubmitting ? "Saving..." : "Save Company"}
            </Button>
          </Card.Footer>
        </Card>
      )}
    </div>
  );
}