import express from "express";
import dotenv from "dotenv";
import { dbConnection } from "./database/models/dbConnection.js";
import { userRouter } from "./src/modules/user/user.routes.js";
import { noteRouter } from "./src/modules/note/note.route.js";
import User from './database/models/user.model.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Database Connection
dbConnection();

// Routes
app.use("/auth", userRouter);
app.use(noteRouter);

// Root route
app.get("/", (req, res) => res.send("Hello World!"));

app.listen(port, () => console.log(`Example app listening on port ${port}!`)); 