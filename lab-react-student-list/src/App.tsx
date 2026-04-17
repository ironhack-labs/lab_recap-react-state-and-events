// Iteration 1:
import { useState } from "react";
import './App.css';
import studentsData from "./students";
// Iteration 2: importamos el formulario
import AddStudentForm from "./components/AddStudentForm";


type Student = {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  program: string;
  image: string;
  graduationYear: number;
  graduated: boolean;
};

export default function App() {
  // objeto de estado tipo Student, con el array de estudiantes
  const [students, setStudents] = useState(studentsData);

  //Iteration 3: función para agregar un nuevo estudiante
  const addStudent = (newStudent: Student) => {
    setStudents([...students, newStudent]);
  };

  return (
    <div>
      <h1>Student List</h1>

      {/* Aquí generamos la lista con .map */}
      <div class="student-list">
        {students.map((student)=>{
          return(
            <div key={student._id} className="student-card">
              <img src={student.image} alt={student.fullName} />
              <h3>{student.fullName}</h3>
              <p><strong>Program: </strong>{student.program}</p>
              <p><strong>Email: </strong>{student.email}</p>
              <p><strong>Phone: </strong>{student.phone}</p>
              <p><strong>Graduated: </strong>{student.graduated ? "Yes":"No"}</p>
            </div>
        )})}

      </div>
        
      {/* Pasamos la función como una PROP llamada onAddStudent */}
      <AddStudentForm onAddStudent={addStudent} />

    </div>
  )
};