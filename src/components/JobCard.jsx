import { useState } from "react";
import { useJobs } from "../context/JobContext";

function JobCard({ job, status }) {
  const { deleteJob, updateJob } = useJobs();

  const [isEditing, setIsEditing] = useState(false);
  const [company, setCompany] = useState(job.company);
  const [role, setRole] = useState(job.role);
  const [jobStatus, setJobStatus] = useState(job.status);

  const handleSave = () => {
    if (!company.trim() || !role.trim()) {
      alert("Fields cannot be empty");
      return;
    }

    updateJob({
      id: job.id,
      company,
      role,
      status: jobStatus,
    });

    setIsEditing(false);
  };

  const handleCancel = () => {
    setCompany(job.company);
    setRole(job.role);
    setJobStatus(job.status);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className={`job-card ${jobStatus.toLowerCase()}`}>
        <input
          type="text"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder="Company"
        />

        <input
          type="text"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          placeholder="Role"
        />

        <select
          value={jobStatus}
          onChange={(e) => setJobStatus(e.target.value)}
        >
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>

        <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.5rem" }}>
          <button onClick={handleSave}>Save</button>
          <button onClick={handleCancel}>Cancel</button>
        </div>
      </div>
    );
  }

  return (
    <div className={`job-card ${status.toLowerCase()}`}>
      <h3>{job.role}</h3>
      <p>{job.company}</p>

      <div style={{ display: "flex", gap: "0.5rem" }}>
        <button onClick={() => setIsEditing(true)}>Edit</button>
        <button onClick={() => deleteJob(job.id)}>Delete</button>
      </div>
    </div>
  );
}

export default JobCard;
