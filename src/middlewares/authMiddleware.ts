import { Request, Response, NextFunction } from "express";

const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const auth = req.headers["authorization"];

  if (!auth) {
    return res.status(401).json({
      error: "Acceso denegado",
      message: "El header 'Authorization' es requerido",
    });
  }

  if (auth !== "fha5HpDXSXSjKU0QCbdXiz1a") {
    return res.status(401).json({
      error: "Acceso denegado",
      message: "El header 'Authorization' no es válido",
    });
  }

  next();
};

export default authMiddleware;