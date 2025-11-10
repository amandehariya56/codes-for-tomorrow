import express from "express";
import { login, logout } from "../controllers/authController";

const authrouter = express.Router();

authrouter.post("/login", login);
authrouter.post("/logout", logout);

export default authrouter;
