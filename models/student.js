import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    rollno: {
      type: Number,
      required: [true, "Roll number is required"],
      unique: true,
    },
    course: {
      type: String,
      trim: true,
    },
    age: {
      type: Number,
      min: [0, "Age must be a positive number"],
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      unique: true,
    },
    city: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

const Student = mongoose.model("Student", studentSchema);
export default Student;
