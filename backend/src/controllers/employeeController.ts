import { Request, Response } from "express";
import { Employee } from "../models/Employee";

export const createEmployee = async (req: Request, res: Response) => {
  try {
    const { name, email, basicSalary, hra, allowances } = req.body;

    const employee = await Employee.create({
      name,
      email,
      basicSalary: Number(basicSalary),
      hra: Number(hra) || 0,
      allowances: Number(allowances) || 0,
    });

    res.json({ message: "Employee created", employee });
  } catch (err) {
    res.status(500).json({ message: "Error creating employee", err });
  }
};


export const getEmployee = async (req: Request, res: Response) => {
  try {
    const employee = await Employee.findByPk(req.params.id);
    if (!employee) return res.status(404).json({ message: "Employee not found" });
    res.json(employee);
  } catch (err) {
    res.status(500).json({ message: "Error fetching employee", err });
  }
};

export const getAllEmployees = async (req: Request, res: Response) => {
  try {
    const employees = await Employee.findAll();
    res.json(employees);
  } catch (err) {
    res.status(500).json({ message: "Error fetching employees", err });
  }
};

export const updateEmployee = async (req: Request, res: Response) => {
  try {
    const { name, email, basicSalary, hra, allowances } = req.body;
    const employee = await Employee.findByPk(req.params.id);
    if (!employee) return res.status(404).json({ message: "Employee not found" });

    await employee.update({
      name,
      email,
      basicSalary: Number(basicSalary),
      hra: Number(hra) || 0,
      allowances: Number(allowances) || 0,
    });

    res.json({ message: "Employee updated", employee });
  } catch (err) {
    res.status(500).json({ message: "Error updating employee", err });
  }
};

export const deleteEmployee = async (req: Request, res: Response) => {
  try {
    const employee = await Employee.findByPk(req.params.id);
    if (!employee) return res.status(404).json({ message: "Employee not found" });

    await employee.destroy();
    res.json({ message: "Employee deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting employee", err });
  }
};
