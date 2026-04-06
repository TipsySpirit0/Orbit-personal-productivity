import Sidebar from "./components/Sidebar";
import { Outlet } from "react-router-dom";

function App() {
  return (
    <div className="flex divide-x divide-slate-600 bg-mainbg-dark">
      <Sidebar />
      <Outlet />
    </div>
  );
}

export default App;
