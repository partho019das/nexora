import { getcompanyjobs } from '@/lib/api/action';
import React from 'react';

const RecruiterJobs = async() => {
     const companyid="123"
    const jobs=await getcompanyjobs(id)
    return (
        <div>
            <h1>Recruiter company all jobs jobs page</h1>  
        </div>
    );
};

export default RecruiterJobs;