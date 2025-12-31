import { JobProvider } from "./context/JobContext";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <JobProvider>
      <Dashboard />
    </JobProvider>
  );
}

export default App;
