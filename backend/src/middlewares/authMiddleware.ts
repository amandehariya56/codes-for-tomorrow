import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";


const JWT_SECRET = process.env.JWT_SECRET || "7586a0de70d7c58ff9cc60b2d1df4beb";

export interface AuthRequest extends Request {
  user?: any;
}

export const verifyToken = (roles?: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const token = req.cookies.token;
      if (!token) return res.status(401).json({ message: "Not authenticated" });

      const decoded = jwt.verify(token, JWT_SECRET) as any;
      req.user = decoded;

      if (roles && !roles.includes(decoded.role)) {
        return res.status(403).json({ message: "Access denied" });
      }

      next();
    } catch {
      return res.status(401).json({ message: "Invalid token" });
    }
  };
};
