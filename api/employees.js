import express from "express";
import {
  createEmployee,
  getEmployees,
  getEmployee,
  updateEmployee,
  deleteEmployee,
} from "#db/queries/employees";

const router = express.Router();
export default router;

const isPosInt = (str) => /^\d+$/.test(str) && Number(str) >= 0;

router.get("/", (_req, res) => {
  res.send("Welcome to the Fullstack Employees API.");
});

router.get("/employees", async (_req, res) => {
  const employees = await getEmployees();
  res.json(employees);
});

router.post("/employees", async (req, res) => {
  if (!req.body) return res.status(400).send();
  const { name, birthday, salary } = req.body;
  if (!name || !birthday || salary === undefined) {
    return res.status(400).send();
  }
  const employee = await createEmployee({ name, birthday, salary });
  res.status(201).json(employee);
});

router.get("/employees/:id", async (req, res) => {
  const { id } = req.params;
  if (!isPosInt(id)) return res.status(400).send();
  const employee = await getEmployee(+id);
  if (!employee) return res.status(404).send();
  res.json(employee);
});

router.delete("/employees/:id", async (req, res) => {
  const { id } = req.params;
  if (!isPosInt(id)) return res.status(400).send();
  const employee = await deleteEmployee(+id);
  if (!employee) return res.status(404).send();
  res.status(204).send();
});

router.put("/employees/:id", async (req, res) => {
  if (!req.body) return res.status(400).send();
  const { id } = req.params;
  if (!isPosInt(id)) return res.status(400).send();
  const { name, birthday, salary } = req.body;
  if (!name || !birthday || salary === undefined) {
    return res.status(400).send();
  }
  const employee = await updateEmployee({
    id: +id,
    name,
    birthday,
    salary,
  });
  if (!employee) return res.status(404).send();
  res.json(employee);
});
