import React, { useState } from "react";
import "./StudentManager.css";

function StudentManager() {
  const initialStudents = [
    { id: 2400031000, name: "Rahul", course: "CSE" },
    { id: 2400031001, name: "Sneha", course: "AI&DS" },
    { id: 2400031002, name: "Arjun", course: "IT" },
    { id: 2400031003, name: "Priya", course: "CS" },
    { id: 2400031004, name: "Kiran", course: "CSE" }
  ];

  const [students, setStudents] = useState(initialStudents);
  const [newStudent, setNewStudent] = useState({ id: "", name: "", course: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewStudent({ ...newStudent, [name]: value });
  };

  const addStudent = () => {
    setStudents([...students, newStudent]);
    setNewStudent({ id: "", name: "", course: "" });
  };

  const deleteStudent = (id) => {
    const updated = students.filter((student) => student.id !== id);
    setStudents(updated);
  };

  return (
    <div className="container">
      <h2>Student Manager</h2>

      {/* Add Student Form */}
      <div className="form">
        <input
          name="id"
          value={newStudent.id}
          onChange={handleChange}
          placeholder="Student ID"
        />
        <input
          name="name"
          value={newStudent.name}
          onChange={handleChange}
          placeholder="Name"
        />
        <input
          name="course"
          value={newStudent.course}
          onChange={handleChange}
          placeholder="Course"
        />
        <button onClick={addStudent}>Add Student</button>
      </div>

      {/* Student List */}
      {students.length === 0 ? (
        <p>No students found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Course</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.course}</td>
                <td>
                  <button onClick={() => deleteStudent(student.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentManager;