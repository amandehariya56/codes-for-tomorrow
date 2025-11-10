import express from "express";
import { calculateSalary } from "../controllers/salaryController";
import { verifyToken } from "../middlewares/authMiddleware";

const salaryRoutes = express.Router();

salaryRoutes.post("/calculate", verifyToken(["admin", "hr"]), calculateSalary);

export default salaryRoutes;
