import { useState, useEffect } from "react";
import axiosClient from "../api/axiosClient";

interface Employee {
  id: number;
  name: string;
  email: string;
}

export default function Salary() {
  const [employeeId, setEmployeeId] = useState("");
  const [month, setMonth] = useState("");
  const [result, setResult] = useState<any>(null);
  const [employees, setEmployees] = useState<Employee[]>([]);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const res = await axiosClient.get("/employees");
        setEmployees(res.data);
      } catch (err) {
        console.error("Failed to fetch employees", err);
      }
    };
    fetchEmployees();
  }, []);

  const handleCalculate = async () => {
    try {
      const res = await axiosClient.post("/salary/calculate", {
        employeeId,
        month,
      });
      setResult(res.data);
    } catch (err) {
      alert("Error calculating salary");
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Salary Calculation</h1>

      <div className="flex gap-3 mb-4">
        <select
          value={employeeId}
          onChange={(e) => setEmployeeId(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">Select Employee</option>
          {employees.map((emp) => (
            <option key={emp.id} value={emp.id}>
              {emp.name}
            </option> 
          ))}
        </select>
        <input
          type="month"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          className="border p-2 rounded"
        />
        <button
          onClick={handleCalculate}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Calculate
        </button>
      </div>

      {result && (
        <div className="border rounded p-4 bg-white shadow-md">
          <h2 className="text-xl font-semibold mb-3">Salary Details</h2>
          <p><b>Gross Salary:</b> ₹{result.grossSalary}</p>
          <p><b>PF:</b> ₹{result.pf}</p>
          <p><b>Tax:</b> ₹{result.tax}</p>
          <p><b>Full Days:</b> {result.fullDays}</p>
          <p><b>Half Days:</b> {result.halfDays}</p>
          <p><b>Total Salary:</b> ₹{result.totalSalary}</p>
          <p><b>Net Salary:</b> ₹{result.netSalary}</p>
        </div>
      )}
    </div>
  );
}
