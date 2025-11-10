import { useAuth } from "../store/useAuth";
import { Link } from "react-router-dom";

export default function Navbar() {
  const { logout } = useAuth();

  return (
    <nav className="flex justify-between bg-blue-600 text-white p-4">
      <div className="flex gap-6">
        <Link to="/">Dashboard</Link>
        <Link to="/employees">Employees</Link>
        <Link to="/attendance">Attendance</Link>
        <Link to="/salary">Salary</Link>
        <Link to="/payroll">Payroll</Link>
      </div>
      <button onClick={logout} className="bg-red-500 px-4 py-1 rounded">
        Logout
      </button>
    </nav>
  );
}
