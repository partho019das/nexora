"use client";

import React, { useState } from "react";
import { Button, Card, Switch, toast } from "@heroui/react";
import { creatjob } from "@/lib/action/jobs";
import { useSession } from "@/lib/auth-client";

const INITIAL_JOB_FORM = {
  jobTitle: "",
  jobCategory: "Design",
  jobType: "Part-time",
  salaryMin: "",
  salaryMax: "",
  currency: "EUR (€)",
  location: "",
  isRemote: false,
  applicationDeadline: "",
  responsibilities: "",
  requirements: "",
  benefits: "",
};

const INITIAL_ERRORS = {
  jobTitle: "",
  salaryRange: "",
  location: "",
  applicationDeadline: "",
  responsibilities: "",
  requirements: "",
};

const NewJobs = () => {
  const { data: session } = useSession();
  const [formData, setFormData] = useState(INITIAL_JOB_FORM);
  const [errors, setErrors] = useState(INITIAL_ERRORS);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const clearFieldError = (fieldName) => {
    setErrors((prev) => {
      if (!prev[fieldName]) return prev;
      return { ...prev, [fieldName]: "" };
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "jobTitle") clearFieldError("jobTitle");
    if (name === "salaryMin" || name === "salaryMax") clearFieldError("salaryRange");
    if (name === "location") clearFieldError("location");
    if (name === "applicationDeadline") clearFieldError("applicationDeadline");
    if (name === "responsibilities") clearFieldError("responsibilities");
    if (name === "requirements") clearFieldError("requirements");
  };

  const handleRemoteChange = (checked) => {
    setFormData((prev) => ({
      ...prev,
      isRemote: checked,
      location: checked
        ? "Remote"
        : prev.location === "Remote"
          ? ""
          : prev.location,
    }));
    clearFieldError("location");
  };

  const validateForm = () => {
    const nextErrors = { ...INITIAL_ERRORS };

    if (!formData.jobTitle.trim()) {
      nextErrors.jobTitle = "Job title is required.";
    }

    const minVal = formData.salaryMin !== "" ? Number(formData.salaryMin) : null;
    const maxVal = formData.salaryMax !== "" ? Number(formData.salaryMax) : null;

    if ((minVal !== null && minVal < 0) || (maxVal !== null && maxVal < 0)) {
      nextErrors.salaryRange = "Salary values cannot be negative.";
    } else if (minVal !== null && maxVal !== null && minVal > maxVal) {
      nextErrors.salaryRange = "Minimum salary cannot be greater than maximum salary.";
    }

    if (!formData.isRemote && !formData.location.trim()) {
      nextErrors.location = "Location is required unless Remote is enabled.";
    }

    if (!formData.applicationDeadline) {
      nextErrors.applicationDeadline = "Please select an application deadline.";
    }

    if (!formData.responsibilities.trim()) {
      nextErrors.responsibilities = "Responsibilities are required.";
    }

    if (!formData.requirements.trim()) {
      nextErrors.requirements = "Requirements are required.";
    }

    setErrors(nextErrors);
    return !Object.values(nextErrors).some(Boolean);
  };

  const handleCancel = () => {
    setFormData(INITIAL_JOB_FORM);
    setErrors(INITIAL_ERRORS);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    const isValid = validateForm();
    if (!isValid) {
      return;
    }

    const companyId = session?.user?.companyId || session?.user?.id;
    if (!companyId) {
      toast.danger("Please sign in as a recruiter to post a job.");
      return;
    }

    const jobPayload = {
      companyId,
      jobTitle: formData.jobTitle.trim(),
      jobCategory: formData.jobCategory,
      jobType: formData.jobType,
      salaryRange: {
        min: formData.salaryMin !== "" ? Number(formData.salaryMin) : null,
        max: formData.salaryMax !== "" ? Number(formData.salaryMax) : null,
        currency: formData.currency,
      },
      location: formData.isRemote ? "Remote" : formData.location.trim(),
      isRemote: formData.isRemote,
      applicationDeadline: formData.applicationDeadline,
      responsibilities: formData.responsibilities.trim(),
      requirements: formData.requirements.trim(),
      benefits: formData.benefits.trim(),
    };

    try {
      setIsSubmitting(true);
      const res = await creatjob(jobPayload);
      if (res?.insertedId) {
        toast.success("Job Posted Successfully");
        setFormData(INITIAL_JOB_FORM);
        setErrors(INITIAL_ERRORS);
      }
    } catch (error) {
      toast.danger("Failed to post job");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const hasSalaryError = Boolean(errors.salaryRange);

  return (
    <Card className="mx-auto mt-5 mb-5 w-full max-w-3xl border border-slate-800 bg-[#0b0f1d] text-slate-100 shadow-2xl">
      <Card.Header className="border-b border-slate-800/90 px-6 py-5">
        <Card.Title className="text-xl font-semibold tracking-tight text-white">
          Post a New Job
        </Card.Title>
      </Card.Header>

      <Card.Content className="p-6">
        <form
          id="new-job-form"
          onSubmit={handleSubmit}
          noValidate
          aria-label="Post a new job form"
          className="space-y-8"
        >
          {/* Section 1: Job Information */}
          <div className="space-y-5">
            <h2 className="text-base font-semibold text-white">
              Job Information
            </h2>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label
                  htmlFor="jobTitle"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Job Title
                </label>
                <input
                  id="jobTitle"
                  name="jobTitle"
                  type="text"
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.jobTitle)}
                  aria-describedby={errors.jobTitle ? "jobTitle-error" : undefined}
                  value={formData.jobTitle}
                  onChange={handleChange}
                  placeholder="e.g. Frontend Developer"
                  className={`w-full rounded-xl border bg-[#13192e] px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none ${
                    errors.jobTitle
                      ? "border-rose-500 focus:border-rose-400"
                      : "border-slate-800 focus:border-indigo-400"
                  }`}
                />
                {errors.jobTitle && (
                  <p
                    id="jobTitle-error"
                    role="alert"
                    className="mt-1.5 text-xs text-rose-400"
                  >
                    {errors.jobTitle}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="jobCategory"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Job Category
                </label>
                <select
                  id="jobCategory"
                  name="jobCategory"
                  value={formData.jobCategory}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-800 bg-[#13192e] px-4 py-2.5 text-sm text-white outline-none focus:border-indigo-400"
                >
                  <option value="Design" className="bg-[#0b0f1d] text-white">
                    Design
                  </option>
                  <option value="Engineering" className="bg-[#0b0f1d] text-white">
                    Engineering
                  </option>
                  <option value="Product" className="bg-[#0b0f1d] text-white">
                    Product
                  </option>
                  <option value="Marketing" className="bg-[#0b0f1d] text-white">
                    Marketing
                  </option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label
                  htmlFor="jobType"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Job Type
                </label>
                <select
                  id="jobType"
                  name="jobType"
                  value={formData.jobType}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-800 bg-[#13192e] px-4 py-2.5 text-sm text-white outline-none focus:border-indigo-400"
                >
                  <option value="Full-time" className="bg-[#0b0f1d] text-white">
                    Full-time
                  </option>
                  <option value="Part-time" className="bg-[#0b0f1d] text-white">
                    Part-time
                  </option>
                  <option value="Contract" className="bg-[#0b0f1d] text-white">
                    Contract
                  </option>
                  <option value="Internship" className="bg-[#0b0f1d] text-white">
                    Internship
                  </option>
                </select>
              </div>

              <div>
                <span className="mb-2 block text-sm font-medium text-slate-300">
                  Salary Range
                </span>
                <div className="grid grid-cols-3 gap-2.5">
                  <input
                    id="salaryMin"
                    name="salaryMin"
                    type="number"
                    min="0"
                    aria-invalid={hasSalaryError}
                    aria-describedby={
                      hasSalaryError ? "salaryRange-error" : undefined
                    }
                    value={formData.salaryMin}
                    onChange={handleChange}
                    placeholder="Min"
                    aria-label="Minimum Salary"
                    className={`w-full rounded-xl border bg-[#13192e] px-3 py-2.5 text-sm text-white placeholder-slate-500 outline-none ${
                      hasSalaryError
                        ? "border-rose-500 focus:border-rose-400"
                        : "border-slate-800 focus:border-indigo-400"
                    }`}
                  />
                  <input
                    id="salaryMax"
                    name="salaryMax"
                    type="number"
                    min="0"
                    aria-invalid={hasSalaryError}
                    aria-describedby={
                      hasSalaryError ? "salaryRange-error" : undefined
                    }
                    value={formData.salaryMax}
                    onChange={handleChange}
                    placeholder="Max"
                    aria-label="Maximum Salary"
                    className={`w-full rounded-xl border bg-[#13192e] px-3 py-2.5 text-sm text-white placeholder-slate-500 outline-none ${
                      hasSalaryError
                        ? "border-rose-500 focus:border-rose-400"
                        : "border-slate-800 focus:border-indigo-400"
                    }`}
                  />
                  <select
                    id="currency"
                    name="currency"
                    value={formData.currency}
                    onChange={handleChange}
                    aria-label="Salary Currency"
                    className="w-full rounded-xl border border-slate-800 bg-[#13192e] px-2.5 py-2.5 text-sm text-white outline-none focus:border-indigo-400"
                  >
                    <option value="EUR (€)" className="bg-[#0b0f1d] text-white">
                      EUR (€)
                    </option>
                    <option value="USD ($)" className="bg-[#0b0f1d] text-white">
                      USD ($)
                    </option>
                    <option value="BDT (৳)" className="bg-[#0b0f1d] text-white">
                      BDT (৳)
                    </option>
                  </select>
                </div>
                {hasSalaryError && (
                  <p
                    id="salaryRange-error"
                    role="alert"
                    className="mt-1.5 text-xs text-rose-400"
                  >
                    {errors.salaryRange}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="location"
                    className="text-sm font-medium text-slate-300"
                  >
                    Location
                  </label>

                  <Switch
                    isSelected={formData.isRemote}
                    onChange={handleRemoteChange}
                    size="sm"
                    aria-label="Remote job"
                  >
                    <Switch.Content className="flex items-center gap-2">
                      <Switch.Control className="border border-zinc-700 bg-zinc-900 transition-colors data-[selected=true]:border-emerald-500 data-[selected=true]:bg-emerald-500">
                        <Switch.Thumb className="bg-zinc-300 data-[selected=true]:bg-white" />
                      </Switch.Control>
                      <span className="text-xs text-slate-300">Remote</span>
                    </Switch.Content>
                  </Switch>
                </div>

                <div
                  className={`flex items-center rounded-xl border px-3.5 transition-colors ${
                    formData.isRemote
                      ? "cursor-not-allowed border-slate-800/60 bg-[#0e1324] opacity-60"
                      : errors.location
                        ? "border-rose-500 bg-[#13192e] focus-within:border-rose-400"
                        : "border-slate-800 bg-[#13192e] focus-within:border-indigo-400"
                  }`}
                >
                  <span className="mr-2.5 text-sm text-slate-400">◎</span>
                  <input
                    id="location"
                    name="location"
                    type="text"
                    disabled={formData.isRemote}
                    aria-disabled={formData.isRemote}
                    aria-invalid={Boolean(errors.location)}
                    aria-describedby={
                      errors.location ? "location-error" : undefined
                    }
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="City, Country"
                    className="w-full bg-transparent py-2.5 text-sm text-white placeholder-slate-500 outline-none disabled:cursor-not-allowed"
                  />
                </div>
                {errors.location && (
                  <p
                    id="location-error"
                    role="alert"
                    className="mt-1.5 text-xs text-rose-400"
                  >
                    {errors.location}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="applicationDeadline"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Application Deadline
                </label>
                <input
                  id="applicationDeadline"
                  name="applicationDeadline"
                  type="date"
                  aria-required="true"
                  aria-invalid={Boolean(errors.applicationDeadline)}
                  aria-describedby={
                    errors.applicationDeadline
                      ? "applicationDeadline-error"
                      : undefined
                  }
                  value={formData.applicationDeadline}
                  onChange={handleChange}
                  className={`w-full rounded-xl border bg-[#13192e] px-4 py-2.5 text-sm text-white outline-none ${
                    errors.applicationDeadline
                      ? "border-rose-500 focus:border-rose-400"
                      : "border-slate-800 focus:border-indigo-400"
                  }`}
                />
                {errors.applicationDeadline && (
                  <p
                    id="applicationDeadline-error"
                    role="alert"
                    className="mt-1.5 text-xs text-rose-400"
                  >
                    {errors.applicationDeadline}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Section 2: Job Details & Description */}
          <div className="space-y-5 border-t border-slate-800/80 pt-6">
            <h2 className="text-base font-semibold text-white">
              Job Details &amp; Description
            </h2>

            <div>
              <label
                htmlFor="responsibilities"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Responsibilities
              </label>
              <textarea
                id="responsibilities"
                name="responsibilities"
                rows={4}
                aria-required="true"
                aria-invalid={Boolean(errors.responsibilities)}
                aria-describedby={
                  errors.responsibilities ? "responsibilities-error" : undefined
                }
                value={formData.responsibilities}
                onChange={handleChange}
                placeholder="Outline the core everyday responsibilities for this role..."
                className={`w-full rounded-xl border bg-[#13192e] p-4 text-sm text-white placeholder-slate-500 outline-none ${
                  errors.responsibilities
                    ? "border-rose-500 focus:border-rose-400"
                    : "border-slate-800 focus:border-indigo-400"
                }`}
              />
              {errors.responsibilities && (
                <p
                  id="responsibilities-error"
                  role="alert"
                  className="mt-1.5 text-xs text-rose-400"
                >
                  {errors.responsibilities}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="requirements"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Requirements
              </label>
              <textarea
                id="requirements"
                name="requirements"
                rows={4}
                aria-required="true"
                aria-invalid={Boolean(errors.requirements)}
                aria-describedby={
                  errors.requirements ? "requirements-error" : undefined
                }
                value={formData.requirements}
                onChange={handleChange}
                placeholder="List key skills, experience, or qualifications needed..."
                className={`w-full rounded-xl border bg-[#13192e] p-4 text-sm text-white placeholder-slate-500 outline-none ${
                  errors.requirements
                    ? "border-rose-500 focus:border-rose-400"
                    : "border-slate-800 focus:border-indigo-400"
                }`}
              />
              {errors.requirements && (
                <p
                  id="requirements-error"
                  role="alert"
                  className="mt-1.5 text-xs text-rose-400"
                >
                  {errors.requirements}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="benefits"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Benefits (Optional)
              </label>
              <textarea
                id="benefits"
                name="benefits"
                rows={3}
                value={formData.benefits}
                onChange={handleChange}
                placeholder="Perks, healthcare, equity, remote stipends..."
                className="w-full rounded-xl border border-slate-800 bg-[#13192e] p-4 text-sm text-white placeholder-slate-500 outline-none focus:border-indigo-400"
              />
            </div>
          </div>
        </form>
      </Card.Content>

      <Card.Footer className="flex items-center justify-end gap-3 border-t border-slate-800/90 px-6 py-4">
        <Button
          type="button"
          variant="ghost"
          isDisabled={isSubmitting}
          onPress={handleCancel}
          className="rounded-xl border border-slate-700 bg-[#13192e] px-5 text-slate-200 hover:bg-slate-800"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          form="new-job-form"
          isDisabled={isSubmitting}
          className="rounded-xl bg-white px-6 font-medium text-slate-950 hover:bg-slate-200"
        >
          {isSubmitting ? "Posting..." : "Post"}
        </Button>
      </Card.Footer>
    </Card>
  );
};

export default NewJobs;