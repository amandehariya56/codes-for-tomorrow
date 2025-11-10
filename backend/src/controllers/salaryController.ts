import { Request, Response } from "express";
import { Attendance } from "../models/Attendance";
import { Employee } from "../models/Employee";
import dayjs from "dayjs";

const TAX_SLABS = [
  { limit: 25000, rate: 0.05 },
  { limit: 50000, rate: 0.1 },
  { limit: 100000, rate: 0.2 },
];

function calculateTax(amount: number) {
  let tax = 0;
  for (const slab of TAX_SLABS) {
    if (amount > slab.limit) tax += slab.limit * slab.rate;
  }
  return tax;
}

export const calculateSalary = async (req: Request, res: Response) => {
  try {
    const { employeeId, month } = req.body;
    const employee = await Employee.findByPk(employeeId);
    if (!employee) return res.status(404).json({ message: "Employee not found" });

    const startDate = dayjs(month + "-01").startOf("month").toDate();
    const endDate = dayjs(month + "-01").endOf("month").toDate();

    const attendance = await Attendance.findAll({
      where: { employeeId, date: { $between: [startDate, endDate] } as any },
    });

    const grossSalary = employee.basicSalary + employee.hra + employee.allowances;
    const pf = employee.basicSalary * 0.12;
    const tax = calculateTax(grossSalary);

    let fullDays = 0;
    let halfDays = 0;
    attendance.forEach((a: any) => {
      if (a.hoursWorked >= 8) fullDays++;
      else halfDays++;
    });

    const totalDays = dayjs(endDate).date();
    const dailyWage = grossSalary / totalDays;
    const totalSalary =
      fullDays * dailyWage + halfDays * (dailyWage / 2);
    const netSalary = totalSalary - tax - pf;

    res.json({
      employeeId,
      month,
      grossSalary,
      fullDays,
      halfDays,
      totalSalary,
      pf,
      tax,
      netSalary,
    });
  } catch (err) {
    res.status(500).json({ message: "Error calculating salary", err });
  }
};
