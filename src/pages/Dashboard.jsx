import Navbar from "../components/Navbar";
import Column from "../components/Column";
import JobForm from "../components/JobForm";

const STATUSES = ["Applied", "Interview", "Offer", "Rejected"];

function Dashboard() {
  return (
    <>
      <Navbar />
      <JobForm />
      <div className="board">
        {STATUSES.map((status) => (
          <Column key={status} status={status} />
        ))}
      </div>
    </>
  );
}

export default Dashboard;
