import express from "express";
import employeesRouter from "#api/employees";
const app = express();
app.use(express.json());
app.use("/", employeesRouter);

export default app;

// TODO: this file!
