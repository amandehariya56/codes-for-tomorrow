import express from "express";
import { createEmployee, getEmployee, getAllEmployees, updateEmployee, deleteEmployee } from "../controllers/employeeController";
import { verifyToken } from "../middlewares/authMiddleware";

const employeeRouter = express.Router();

employeeRouter.post("/", verifyToken(["admin", "hr"]), createEmployee);
employeeRouter.get("/", verifyToken(["admin", "hr", "employee"]), getAllEmployees);
employeeRouter.get("/:id", verifyToken(["admin", "hr", "employee"]), getEmployee);
employeeRouter.put("/:id", verifyToken(["admin", "hr"]), updateEmployee);
employeeRouter.delete("/:id", verifyToken(["admin", "hr"]), deleteEmployee);

export default employeeRouter;
