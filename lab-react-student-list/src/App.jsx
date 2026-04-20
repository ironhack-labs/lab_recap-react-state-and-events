import "./App.css";
import { useState } from "react";
import AddStudentForm from "./components/AddStudentForm";

import { studentsData } from "./students";

function App() {
  const [students, setStudents] = useState(studentsData);

  const addStudent = (newStudent) => {
    setStudents([...students, newStudent]);
  };

  return (
    <div className="App">
      <h1 className="text-center spacing-lg">Student Manager</h1>

      <AddStudentForm onAddStudent={addStudent} />

      <div className="student-list">
        {students.map((student) => (
          <div key={student._id} className="student-card card">
            <img src={student.image} alt={student.fullName} />

            <h3>{student.fullName}</h3>

            <p>
              <strong>Program:</strong> {student.program}
            </p>
            <p>
              <strong>Email:</strong> {student.email}
            </p>
            <p>
              <strong>Phone:</strong> {student.phone}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              {student.graduated ? "Graduated" : "Not Graduated"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
