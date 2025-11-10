import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { connectDB, sequelize } from "./src/config/db";
import authRoutes from "./src/routes/authRoutes";
import { User } from "./src/models/User";
import bcrypt from "bcryptjs";
import employeeRouter from './src/routes/employeeRoutes';
import salaryRoutes from './src/routes/salaryRoutes';
import attendanceRoutes from './src/routes/attendanceRoutes';
import payrollRoutes from './src/routes/payrollRoutes';


const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true, 
}));

app.use("/auth", authRoutes);
app.use("/employees", employeeRouter);
app.use("/attendance", attendanceRoutes);
app.use("/salary", salaryRoutes);
app.use("/payroll", payrollRoutes);

connectDB();

// Sync database and create a demo user
sequelize.sync({ force: false }).then(async () => {
  console.log("Tables synced");

  const existingUser = await User.findOne({ where: { email: "admin@example.com" } });
  if (!existingUser) {
    const hashed = await bcrypt.hash("123456", 10);
    await User.create({
      name: "Admin User",
      email: "admin@codefortommorow.com",
      password: hashed,
      role: "admin",
    });
    console.log("Default admin created (email: admin@example.com, pass: 123456)");
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
