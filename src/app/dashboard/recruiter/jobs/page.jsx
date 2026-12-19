
import { getcompanyjobs } from '@/lib/api/action';
import React from 'react';
import Link from 'next/link';

const RecruiterJobs = async () => {
    const companyid = "6b13bff2c4a325c52dd3fb95";

    const jobs = await getcompanyjobs(companyid);
    const displayedJobs = jobs?.slice(0, 3) || [];

    return (
        <div className="min-h-screen p-6">

            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">

                <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        My Jobs
                    </h1>

                    <p className="text-sm text-gray-500 mt-1">
                        Manage and track your job postings.
                    </p>
                </div>

                <Link
                    href="/recruiter/jobs/create"
                    className="bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 transition"
                >
                    + Post a Job
                </Link>

            </div>

            {/* Total Jobs */}
            <div className="mb-6">
                <p className="text-sm text-gray-500">
                    Total Jobs: <span className="font-semibold text-gray-800">
                        {jobs?.length || 0}
                    </span>
                </p>
            </div>

            {/* Jobs Table */}
            <div className="overflow-x-auto rounded-xl border border-gray-200">

                <table className="w-full text-sm text-left">

                    <thead className="bg-gray-100 text-gray-600">
                        <tr>
                            <th className="px-6 py-4 font-semibold">Job Title</th>
                            <th className="px-6 py-4 font-semibold">Type</th>
                            <th className="px-6 py-4 font-semibold">Location</th>
                            <th className="px-6 py-4 font-semibold">Status</th>
                            <th className="px-6 py-4 font-semibold text-center">Action</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-200">

                        {displayedJobs.length > 0 ? (

                            displayedJobs.map((job) => (

                                <tr
                                    key={job._id}
                                    className="hover:bg-gray-100/70 transition"
                                >

                                    <td className="px-6 py-5 font-semibold text-gray-800">
                                        {job.jobTitle}
                                    </td>

                                    <td className="px-6 py-5 text-gray-600">
                                        {job.jobType}
                                    </td>

                                    <td className="px-6 py-5 text-gray-600">
                                        {job.isRemote ? 'Remote' : job.location}
                                    </td>

                                    <td className="px-6 py-5">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                            job.status === 'active'
                                                ? 'bg-green-100 text-green-700'
                                                : 'bg-gray-200 text-gray-600'
                                        }`}>
                                            {job.status}
                                        </span>
                                    </td>

                                    <td className="px-6 py-5">
                                        <div className="flex justify-center items-center gap-2">

                                            <Link
                                                href={`/recruiter/jobs/${job._id}`}
                                                className="px-3 py-1.5 rounded-md text-blue-600 border border-blue-200 hover:bg-blue-50 transition"
                                            >
                                                View
                                            </Link>

                                            <Link
                                                href={`/recruiter/jobs/${job._id}/edit`}
                                                className="px-3 py-1.5 rounded-md text-amber-600 border border-amber-200 hover:bg-amber-50 transition"
                                            >
                                                Edit
                                            </Link>

                                            <button
                                                className="px-3 py-1.5 rounded-md text-red-600 border border-red-200 hover:bg-red-50 transition"
                                            >
                                                Delete
                                            </button>

                                        </div>
                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>
                                <td colSpan="5" className="text-center py-12 text-gray-500">
                                    No jobs found. Start by posting your first job!
                                </td>
                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
};

export default RecruiterJobs;
