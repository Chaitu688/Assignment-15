const API = "http://localhost:3001/api/students";

const apiFetch = async (path, options = {}) => {
  const res = await fetch(`${API}${path}`, options);
  const data = await res.json();
  if (!res.ok) throw { status: res.status, message: data.message || "Request failed" };
  return data;
};

export const getAllStudents = async (req, res) => {
  try {
    const search = req.query.search || "";
    const query = search ? `?search=${encodeURIComponent(search)}` : "";
    const data = await apiFetch(query);

    res.render("index", {
      title: "Students",
      students: data.students,
      search,
      message: req.query.message || "",
    });
  } catch (error) {
    res.status(error.status || 500).send(error.message);
  }
};

export const showAddForm = (req, res) => {
  res.render("addStudent", { title: "Add Student" });
};

export const addStudent = async (req, res) => {
  try {
    const data = await apiFetch("/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });
    res.status(201).json(data);
  } catch (error) {
    res.status(error.status || 400).json({ message: error.message });
  }
};

export const viewStudent = async (req, res) => {
  try {
    const student = await apiFetch(`/view/${req.params.id}`);
    res.render("viewStudent", { title: "Student Details", student });
  } catch (error) {
    res.status(error.status || 500).send(error.message);
  }
};

export const showEditForm = async (req, res) => {
  try {
    const data = await apiFetch(`/edit/${req.params.id}`);
    res.render("editStudent", { title: "Edit Student", student: data.student });
  } catch (error) {
    res.status(error.status || 500).send(error.message);
  }
};

export const updateStudent = async (req, res) => {
  try {
    const data = await apiFetch(`/update/${req.params.id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });
    res.json(data);
  } catch (error) {
    res.status(error.status || 400).json({ message: error.message });
  }
};

export const deleteStudent = async (req, res) => {
  try {
    const data = await apiFetch(`/delete/${req.params.id}`);
    res.json(data);
  } catch (error) {
    res.status(error.status || 500).json({ message: error.message });
  }
};
