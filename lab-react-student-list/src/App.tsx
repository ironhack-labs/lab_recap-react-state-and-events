import { useState } from 'react';
import { studentsData } from './students';
import AddStudentForm from './components/AddStudentForm';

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

  const addStudent = (newStudent: Student) => {
    setStudents([...students, newStudent]);
  };

  return (
    <div>
      <AddStudentForm onAddStudent={addStudent} />
      <h1>Student List</h1>
      <div>
        {students.map(student => (
          <div key={student._id}>
            <img src={student.image} alt={student.fullName} />
            <h3>{student.fullName}</h3>
            <p>Programa: {student.program}</p>
            <p>Email: {student.email}</p>
            <p>Teléfono: {student.phone}</p>
            <p>Graduado: {student.graduated ? 'Sí' : 'No'}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;