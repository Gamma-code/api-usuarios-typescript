import { Request, Response, NextFunction } from "express";

const tokenMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers["token"];

  if (!token) {
    return res.status(403).json({
      error: "Acceso denegado",
      message: "El header 'token' es requerido para este método",
    });
  }

  if (token !== "HIZe4D32twWOUP9h0I1IVTlr") {
    return res.status(403).json({
      error: "Acceso denegado",
      message: "El header 'token' no es válido",
    });
  }

  next();
};

export default tokenMiddleware;