// StudentList.jsx
import React from "react";

const StudentList = ({ students }) => {
  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "20px auto",
        padding: "20px",
        border: "2px solid #6c757d",
        borderRadius: "12px",
        backgroundColor: "#f8f9fa",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "15px" }}>Student List</h2>
      <ul style={{ listStyleType: "none", paddingLeft: "0" }}>
        {students.map((student, index) => (
          <li
            key={index}
            style={{
              marginBottom: "10px",
              fontWeight: student.marks > 50 ? "bold" : "normal",
              color: student.marks > 50 ? "#198754" : "#000",
            }}
          >
            {student.name} - {student.marks} marks
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StudentList;
