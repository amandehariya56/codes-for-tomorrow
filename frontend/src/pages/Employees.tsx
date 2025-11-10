import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";

interface Employee {
  id: number;
  name: string;
  email: string;
  basicSalary: number;
  hra: number;
  allowances: number;
}

export default function Employees() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [form, setForm] = useState({ name: "", email: "", basicSalary: "", hra: "", allowances: "" });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState({ name: "", email: "", basicSalary: "", hra: "", allowances: "" });

  const fetchEmployees = async () => {
    const res = await axiosClient.get("/employees");
    setEmployees(res.data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await axiosClient.post("/employees", form);
    setForm({ name: "", email: "", basicSalary: "", hra: "", allowances: "" });
    fetchEmployees();
  };

  const handleEdit = (emp: Employee) => {
    setEditingId(emp.id);
    setEditForm({
      name: emp.name,
      email: emp.email,
      basicSalary: emp.basicSalary.toString(),
      hra: emp.hra.toString(),
      allowances: emp.allowances.toString(),
    });
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      await axiosClient.put(`/employees/${editingId}`, editForm);
      setEditingId(null);
      setEditForm({ name: "", email: "", basicSalary: "", hra: "", allowances: "" });
      fetchEmployees();
    }
  };

  const handleDelete = async (id: number) => {
    await axiosClient.delete(`/employees/${id}`);
    fetchEmployees();
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <div>
      <h2>Employees</h2>

      <form onSubmit={handleSubmit}>
        <input
        className="border-1 rounded"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
         className="border-1 rounded"
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
         className="border-1 rounded"
          placeholder="Basic Salary"
          type="number"
          value={form.basicSalary}
          onChange={(e) => setForm({ ...form, basicSalary: e.target.value })}
          required
        />
        <input
         className="border-1 rounded"
          placeholder="HRA"
          type="number"
          value={form.hra}
          onChange={(e) => setForm({ ...form, hra: e.target.value })}
        />
        <input
         className="border-1 rounded"
          placeholder="Allowances"
          type="number"
          value={form.allowances}
          onChange={(e) => setForm({ ...form, allowances: e.target.value })}
        />
        <button className="py-2 px-2 bg-blue-400 m-2 rounded">Add Employee</button>
      </form>

      <div>
        <h3>Employee List</h3>
        {employees.length === 0 ? (
          <p>No employees found</p>
        ) : (
          <div>
            {employees.map((emp) => (
              <div key={emp.id}>
                {editingId === emp.id ? (
                  <form onSubmit={handleUpdate}>
                    <input
                      placeholder="Name"
                      value={editForm.name}
                      onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                      required
                    />
                    <input
                      placeholder="Email"
                      type="email"
                      value={editForm.email}
                      onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                      required
                    />
                    <input
                      placeholder="Basic Salary"
                      type="number"
                      value={editForm.basicSalary}
                      onChange={(e) => setEditForm({ ...editForm, basicSalary: e.target.value })}
                      required
                    />
                    <input
                      placeholder="HRA"
                      type="number"
                      value={editForm.hra}
                      onChange={(e) => setEditForm({ ...editForm, hra: e.target.value })}
                    />
                    <input
                      placeholder="Allowances"
                      type="number"
                      value={editForm.allowances}
                      onChange={(e) => setEditForm({ ...editForm, allowances: e.target.value })}
                    />
                    <div>
                      <button type="submit">Update</button>
                      <button type="button" onClick={() => setEditingId(null)}>Cancel</button>
                    </div>
                  </form>
                ) : (
                  <>
                    <p><strong>Name:</strong> {emp.name}</p>
                    <p><strong>Email:</strong> {emp.email}</p>
                    <p><strong>Basic Salary:</strong> {emp.basicSalary}</p>
                    <p><strong>HRA:</strong> {emp.hra}</p>
                    <p><strong>Allowances:</strong> {emp.allowances}</p>
                    <div>
                      <button onClick={() => handleEdit(emp)}>Edit</button>
                      <button onClick={() => handleDelete(emp.id)}>Delete</button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
