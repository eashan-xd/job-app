import { createContext, useContext, useEffect, useState } from "react";

const JobContext = createContext();

const initialJobs = [
  { id: 1, company: "Google", role: "Frontend Engineer", status: "Applied" },
  { id: 2, company: "Microsoft", role: "Software Engineer", status: "Interview" },
  { id: 3, company: "Amazon", role: "React Developer", status: "Offer" },
  { id: 4, company: "Netflix", role: "UI Engineer", status: "Rejected" },
  { id: 5, company: "Stripe", role: "Frontend Developer", status: "Applied" },
];

export const JobProvider = ({ children }) => {
  const [jobs, setJobs] = useState(() => {
    const savedJobs = localStorage.getItem("jobs");
    if (savedJobs && JSON.parse(savedJobs).length > 0) {
      return JSON.parse(savedJobs);
    }
    return initialJobs;
  });

  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  const addJob = (job) => {
    setJobs((prev) => [...prev, job]);
  };

  const deleteJob = (id) => {
    setJobs((prev) => prev.filter((job) => job.id !== id));
  };

  const updateJob = (updatedJob) => {
    setJobs((prev) =>
      prev.map((job) => (job.id === updatedJob.id ? updatedJob : job))
    );
  };

  return (
    <JobContext.Provider
      value={{ jobs, addJob, deleteJob, updateJob }}
    >
      {children}
    </JobContext.Provider>
  );
};

export const useJobs = () => useContext(JobContext);
