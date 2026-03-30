import React, { useState, useEffect } from "react";

function StudentForm({ addStudent, updateStudent, editableStudent }) {
  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [course, setCourse] = useState("");

  // Populate form when editing
  useEffect(() => {
    if (editableStudent) {
      setName(editableStudent.name);
      setRoll(editableStudent.roll);
      setCourse(editableStudent.course);
    }
  }, [editableStudent]);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!name || !roll || !course) {
      alert("Please fill all fields!");
      return;
    }

    const studentData = { name, roll, course, id: editableStudent?.id };

    if (editableStudent) {
      updateStudent(studentData);
    } else {
      addStudent(studentData);
    }

    // Reset form
    setName("");
    setRoll("");
    setCourse("");
  };

  const handleCancel = () => {
    setName("");
    setRoll("");
    setCourse("");
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Roll Number"
        value={roll}
        onChange={(e) => setRoll(e.target.value)}
      />
      <input
        type="text"
        placeholder="Course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      />
      <div className="form-actions">
        <button type="submit">{editableStudent ? "Update" : "Add"}</button>
        {editableStudent && (
          <button type="button" className="cancel-btn" onClick={handleCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default StudentForm;