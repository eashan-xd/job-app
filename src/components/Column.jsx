import { useJobs } from "../context/JobContext";
import JobCard from "./JobCard";

function Column({ status }) {
  const { jobs } = useJobs();

  return (
    <div className="column">
      <h2>{status}</h2>

      {jobs
        .filter((job) => job.status === status)
        .map((job) => (
          <JobCard
            key={job.id}
            job={job}
            status={status}
          />
        ))}
    </div>
  );
}

export default Column;
