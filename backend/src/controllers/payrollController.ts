import { Request, Response } from "express";

export const distributePayroll = async (req: Request, res: Response) => {

  res.json({ message: "Payroll distributed successfully" });
};

export const getPayrollHistory = async (req: Request, res: Response) => {
  const { month } = req.query;
  res.json({ message: `Payroll history for ${month}`, data: [] });
};
