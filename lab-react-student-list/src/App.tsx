import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import { studentsData } from "./students";
import AddStudentForm from "./components/AddStudentForm";

type Student = {
  _id: string;
  fullName: string;
  image: string;
  phone: string;
  email: string;
  program: string;
  graduated: boolean;
};

function App() {
  const [students, setStudents] = useState<Student[]>(studentsData);

  // Función para añadir un estudiante
  const handleAddStudent = (student: Omit<Student, "_id">) => {
    const newStudent: Student = {
      ...student,
      _id: Math.random().toString(36).slice(2, 8),
    };
    setStudents((prev) => [newStudent, ...prev]);
  };

  return (
    <div className="App">
      <h1>Student List</h1>
      <AddStudentForm onAddStudent={handleAddStudent} />
      <div className="student-list">
        {students.map((student) => (
          <div key={student._id} className="student-card">
            <img src={student.image} alt={student.fullName} />
            <h3>{student.fullName}</h3>
            <p>Program: {student.program}</p>
            <p>Email: {student.email}</p>
            <p>Phone: {student.phone}</p>
            <p>Graduated: {student.graduated ? "Yes" : "No"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
