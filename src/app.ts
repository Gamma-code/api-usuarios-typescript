import express from "express";
import authMiddleware from "./middlewares/authMiddleware";
import usersRouter from "./routes/users";

const app = express();

app.use(express.json());
app.use(authMiddleware);

app.use("/api/users", usersRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

export default app;