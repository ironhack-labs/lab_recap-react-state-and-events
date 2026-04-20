import { useState } from "react";

function AddStudentForm({ onAddStudent }) {
  const [fullName, setFullName] = useState("");
  const [image, setImage] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [program, setProgram] = useState("");
  const [graduated, setGraduated] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    const newStudent = {
      _id: crypto.randomUUID(),
      fullName,
      image,
      phone,
      email,
      program,
      graduated,
    };

    onAddStudent(newStudent);

    setFullName("");
    setImage("");
    setPhone("");
    setEmail("");
    setProgram("");
    setGraduated(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <span>Add a Student</span>

      <div>
        <label>Full Name:</label>
        <input
          type="text"
          placeholder="Your name here"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />
      </div>

      <div>
        <label>Image URL:</label>
        <input
          type="url"
          placeholder="https://"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          required
        />
      </div>

      <div>
        <label>Phone:</label>
        <input
          type="tel"
          placeholder="xxx"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />
      </div>

      <div>
        <label>Email:</label>
        <input
          type="email"
          placeholder="email@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div>
        <label>Program:</label>
        <select
          value={program}
          onChange={(e) => setProgram(e.target.value)}
          required
        >
          <option value="">-- Please select --</option>
          <option value="Web Dev">Web Dev</option>
          <option value="UX/UI">UX/UI</option>
          <option value="Data">Data</option>
        </select>
      </div>

      <div>
        <label>
          <input
            type="checkbox"
            checked={graduated}
            onChange={(e) => setGraduated(e.target.checked)}
          />
          Graduated
        </label>
      </div>

      <button type="submit">Add Student</button>
    </form>
  );
}

export default AddStudentForm;
