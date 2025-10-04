import { Subject } from "../models/Subject.js";


// Create a new subject
exports.createSubject = async (req, res) => {
  try {
    const { name, code, teacherIds, studentIds, description, department } = req.body;

    const subject = new Subject({
      name,
      code,
      teacherIds,
      studentIds,
      description,
      department,
    });

    await subject.save();
    res.status(201).json(subject);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: err.message });
  }
};

// Get all subjects
exports.getSubjects = async (req, res) => {
  try {
    // Populate teachers & students if needed
    const subjects = await Subject.find()
      .populate("teacherIds", "firstName lastName email")
      .populate("studentIds", "firstName lastName email");

    res.json(subjects);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// Get single subject by ID
exports.getSubjectById = async (req, res) => {
  try {
    const subject = await Subject.findById(req.params.id)
      .populate("teacherIds", "firstName lastName email")
      .populate("studentIds", "firstName lastName email");
    if (!subject) return res.status(404).json({ message: "Subject not found" });
    res.json(subject);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// Update a subject
exports.updateSubject = async (req, res) => {
  try {
    const { name, code, teacherIds, studentIds, description, department } = req.body;

    const subject = await Subject.findByIdAndUpdate(
      req.params.id,
      { name, code, teacherIds, studentIds, description, department },
      { new: true } // return updated doc
    );

    if (!subject) return res.status(404).json({ message: "Subject not found" });
    res.json(subject);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: err.message });
  }
};

// Delete a subject
exports.deleteSubject = async (req, res) => {
  try {
    const subject = await Subject.findByIdAndDelete(req.params.id);
    if (!subject) return res.status(404).json({ message: "Subject not found" });
    res.json({ message: "Subject deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};
