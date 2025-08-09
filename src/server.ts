import express from "express";
import dotenv from "dotenv";
import logger from "node-color-log";
import prisma from "./lib/prisma.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  logger.info("server has started");
});

app.get("/adduser", async (req, res) => {
  const name = req.query.name as string;
  const email = req.query.email as string;
  if (!name || !email) {
    return res.status(400).send("Name and email are required");
  }
  await prisma.test.create({
    data: {
      name: name,
      email: email,
    },
  });
  return res.status(201).send("User added successfully");
});

app.get("/getusers", async (req, res) => {
  const users = await prisma.test.findMany();
  res.json(users);
});
