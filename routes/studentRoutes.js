import express from "express";
import { requireAuth } from "../middleware/auth.js";
import {
  addStudent,
  deleteStudent,
  getAllStudents,
  showAddForm,
  showEditForm,
  updateStudent,
  viewStudent,
} from "../controllers/studentController.js";

const router = express.Router();

// Public — render pages
router.get("/", getAllStudents);
router.get("/add", showAddForm);
router.get("/view/:id", viewStudent);
router.get("/edit/:id", showEditForm);

// Protected — API calls with Authorization header
router.post("/add", requireAuth, addStudent);
router.post("/update/:id", requireAuth, updateStudent);
router.get("/delete/:id", requireAuth, deleteStudent);

export { router };
