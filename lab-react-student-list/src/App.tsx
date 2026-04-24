import { useState } from 'react'
import { studentsData } from './students.ts'
import './App.css'

function App() {
  const [data, setData] = useState(studentsData);
  return (
    <>
    <div id="app">
      <section className="student-list">
        {data.map((student) =>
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
