import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import usersRoutes from "./routes/users/usersRoutes.js";
import coursesRoutes from "./routes/courses/coursesRoutes.js";
import studentsRoutes from "./routes/students/studentsRoutes.js";
import { connectDB } from "./config/db.js";
// import rateLimiter from "./middleware/rateLimiter.js";
import loginRoutes from "./routes/login/loginRoutes.js";
import excelRoutes from "./routes/excel/excelRoutes.js";
import pdfRoutes from "./routes/pdf/pdfRoutes.js";
import townshipsRoutes from "./routes/township/townshipsRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;
const __dirname = path.resolve();
app.use(cors()); // CORS allow

// middleware
// if (process.env.NODE_ENV !== "production") {
//   app.use(
//     cors({
//       origin: "http://localhost:5173",
//     })
//   );
// }
app.use(express.json());
// app.use(rateLimiter);
app.use("/api/login", loginRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/townships", townshipsRoutes);
app.use("/api/courses", coursesRoutes);
app.use("/api/students", studentsRoutes);
app.use("/api/students-lists", excelRoutes);
app.use("/api/pdf", pdfRoutes)

// if (process.env.NODE_ENV === "production") {
//   app.use(express.static(path.join(__dirname, "../frontend/dist")));

//   app.get("*", (req, res) => {
//     res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
//   });
// }

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server started on PORT:", PORT);
  });
});
