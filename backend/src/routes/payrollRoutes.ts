import express from "express";
import { distributePayroll, getPayrollHistory } from "../controllers/payrollController";
import { verifyToken } from "../middlewares/authMiddleware";

const payrollRoutes = express.Router();

payrollRoutes.post("/distribute", verifyToken(["admin", "hr"]), distributePayroll);
payrollRoutes.get("/history", verifyToken(["admin", "hr"]), getPayrollHistory);

export default payrollRoutes;
