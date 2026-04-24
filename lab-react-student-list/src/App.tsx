import { useState } from 'react'
import { studentsData } from './students.ts'
import './App.css'
import AddStudentForm from './components/AddStudentForm.tsx';

function App() {
  const [data, setData] = useState(studentsData);
  const addStudent = newStudent => {
    setData([...data, newStudent]);
  }
  return (
    <>
    <div id="app">
      <section>
        <AddStudentForm  onAddStudent={addStudent}/>
      </section>
      <section className="student-list">
        {data && data.map((student) =>
        <article key={student._id}>
          <img src={student.image}/>
          <p className="student-name">{student.fullName}</p>
          <p className="student-progran">Program: {student.program}</p>
          <p>Email: {student.email}</p>
          <p>Phone: {student.phone}</p>
          <p>Graduated: {student.graduated ? 'Yes' : 'No'}</p>
        </article>
        )}
      </section>
    </div>
    </>
  );
}

export default App;