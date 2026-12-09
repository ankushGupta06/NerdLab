import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import questionRoutes from "./routes/question.routes.js";
import authRoutes from "./routes/auth.routes.js";
import runRoutes from "./routes/run.routes.js";
import exampleRoutes from "./routes/example.routes.js";
import profileRoutes from "./routes/profile.routes.js";
import leaderboardRoutes from "./routes/leaderboard.routes.js";
import notebookRoutes from "./routes/notebook.routes.js";
import mlSubmissionRoutes from "./routes/mlSubmission.routes.js";
// import judgeRoutes from "./routes/judge.routes.js";

import { startLeaderboardCron } from "./services/leaderboard.service.js";
import { startSessionReaper } from "./services/ml/notebookSessionService.js";
import { startJobWorker } from "./services/jobs/jobWorker.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json({ limit: "2mb" })); // notebooks/cells can be chunky

startLeaderboardCron();
startSessionReaper(); // sweeps idle/abandoned notebook containers
startJobWorker(); // processes ML_EVALUATION jobs from the Job table

app.use("/api/questions", questionRoutes);
app.use("/api/auth", authRoutes);
app.use("/api", runRoutes);
app.use("/api", exampleRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/leaderboard", leaderboardRoutes);
app.use("/api/notebooks", notebookRoutes);
app.use("/api/ml", mlSubmissionRoutes);
// app.use("/api/judge", judgeRoutes);


app.get("/", (req, res) => {
  res.send("Code Executor API Running");
});

// Routes (we will add later)
import executeRoutes from "./routes/execute.routes.js";
app.use("/api/execute", executeRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
