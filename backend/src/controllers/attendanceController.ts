import { Request, Response } from "express";
import { Attendance } from "../models/Attendance";

export const markAttendance = async (req: Request, res: Response) => {
  try {
    const { employeeId, date, hoursWorked } = req.body;
    const attendance = await Attendance.create({ employeeId, date, hoursWorked });
    res.json({ message: "Attendance marked", attendance });
  } catch (err) {
    res.status(500).json({ message: "Error marking attendance", err });
  }
};
