import React, { useState } from "react";
import StudentForm from "./StudentForm";
import StudentList from "./StudentList";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [editableStudent, setEditableStudent] = useState(null);

  // Add a new student
  const addStudent = (student) => {
    setStudents([...students, { ...student, id: Date.now() }]);
  };

  // Update an existing student
  const updateStudent = (updatedStudent) => {
    setStudents(
      students.map((stu) =>
        stu.id === updatedStudent.id ? updatedStudent : stu
      )
    );
    setEditableStudent(null);
  };

  // Delete a student
  const deleteStudent = (id) => {
    setStudents(students.filter((stu) => stu.id !== id));
  };

  // Edit student
  const editStudent = (student) => {
    setEditableStudent(student);
  };

  return (
    <div className="container">
      <h1>Student Record Management System</h1>
      <StudentForm
        addStudent={addStudent}
        updateStudent={updateStudent}
        editableStudent={editableStudent}
      />
      <StudentList
        students={students}
        deleteStudent={deleteStudent}
        editStudent={editStudent}
      />
    </div>
  );
}

export default App;