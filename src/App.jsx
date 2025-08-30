// App.jsx
import React from "react";
import StudentList from "./components/StudentList";

const App = () => {
  const students = [
    { name: "Alice", marks: 65 },
    { name: "Bob", marks: 45 },
    { name: "Carol", marks: 78 },
    { name: "David", marks: 50 },
  ];

  return (
    <div>
      <StudentList students={students} />
    </div>
  );
};

export default App;
