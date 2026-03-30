import React from "react";

function StudentList({ students, deleteStudent, editStudent }) {
  if (students.length === 0) {
    return <p className="empty">No student records added yet.</p>;
  }

  return (
    <div className="student-list">
      {students.map((stu) => (
        <div className="student-card" key={stu.id}>
          <p><strong>Name:</strong> {stu.name}</p>
          <p><strong>Roll:</strong> {stu.roll}</p>
          <p><strong>Course:</strong> {stu.course}</p>
          <div className="card-actions">
            <button className="edit" onClick={() => editStudent(stu)}>Edit</button>
            <button className="delete" onClick={() => deleteStudent(stu.id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default StudentList;