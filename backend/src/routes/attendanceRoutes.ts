import express from "express";
import { markAttendance } from "../controllers/attendanceController";
import { verifyToken } from "../middlewares/authMiddleware";

const attendanceRoutes = express.Router();

attendanceRoutes.post("/mark", verifyToken(["employee"]), markAttendance);

export default attendanceRoutes;
