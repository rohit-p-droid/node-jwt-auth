import { type Request, type Response, type NextFunction } from "express";
import { JwtService } from "./jwt.service.js";

export const jwtMiddleware =
  (jwtService: JwtService) =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      const authHeader = req.headers.authorization;

      if (!authHeader?.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const token = authHeader.split(" ")[1];
      
      if (!token) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const decoded = jwtService.verify(token);

      (req as any).user = decoded;
      next();
    } catch {
      return res.status(401).json({ message: "Invalid or expired token" });
    }
  };
