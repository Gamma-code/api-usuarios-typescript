import { Router, Request, Response } from "express";
import tokenMiddleware from "../middlewares/tokenMiddleware";
import { User } from "../models/User";

const router = Router();

let users: User[] = [];
let nextId = 1;

// GET todos
router.get("/", (req: Request, res: Response) => {
  res.status(200).json({ total: users.length, data: users });
});

// GET por ID
router.get("/:id", (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);
  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({ error: "Usuario no encontrado" });
  }

  res.json({ data: user });
});

// POST crear
router.post("/", tokenMiddleware, (req: Request, res: Response) => {
  const { email, password, nombre, fechaNacimiento } = req.body;

  if (!email || !password || !nombre || !fechaNacimiento) {
    return res.status(400).json({
      error: "Todos los campos son requeridos",
    });
  }

  const newUser: User = {
    id: nextId++,
    email,
    password,
    nombre,
    fechaNacimiento,
  };

  users.push(newUser);

  res.status(201).json({
    message: "Usuario creado",
    data: newUser,
  });
});

// PUT actualizar
router.put("/:id", tokenMiddleware, (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);
  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({ error: "Usuario no encontrado" });
  }

  const { email, password, nombre, fechaNacimiento } = req.body;

  if (email) user.email = email;
  if (password) user.password = password;
  if (nombre) user.nombre = nombre;
  if (fechaNacimiento) user.fechaNacimiento = fechaNacimiento;

  res.json({
    message: "Usuario actualizado",
    data: user,
  });
});

// DELETE
router.delete("/:id", tokenMiddleware, (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);
  const index = users.findIndex((u) => u.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Usuario no encontrado" });
  }

  const deleted = users.splice(index, 1)[0];

  res.json({
    message: "Usuario eliminado",
    data: deleted,
  });
});

export default router;