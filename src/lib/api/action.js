
const baseurl=process.env.NEXT_PUBLIC_BASE_URL;

export const getcompanyjobs = async (id,status='active') =>{
 
    const res=await fetch(`${baseurl}/api/jobs?companyid=${id}&status=${status}`);
    return res.json();
}