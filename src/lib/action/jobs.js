"use server";

const baseurl = process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_BASE_URL;

export const creatjob = async (newjobdata) => {
  if (!baseurl) {
    throw new Error("Base URL is not configured in environment variables.");
  }

  const res = await fetch(`${baseurl}/api/jobs`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newjobdata),
    cache: "no-store",
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data?.message || "Failed to create job");
  }

  return data;
};