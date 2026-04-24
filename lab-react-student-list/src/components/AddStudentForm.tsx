import { useState } from "react";

export default function AddStudentForm({ onAddStudent }) {
//   const [id, setId] = useState("");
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
      fullName: fullName,
      image: image,
      phone: phone,
      email: email,
      program: program,
      graduated: graduated,
    };
    onAddStudent(newStudent);

    // setId("");
    setFullName("");
    setImage("");
    setPhone("");
    setEmail("");
    setProgram("");
    setGraduated(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Full Name
        <input
          name="fullName"
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
          type="text"
          placeholder="Full Name"
        />
      </label>
      <label>
        image
        <input
          name="image"
          value={image}
          onChange={(event) => setImage(event.target.value)}
          type="url"
          placeholder="Profile Image"
        />
      </label>
      <label>
        Phone number
        <input
          name="phone"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          type="number"
          placeholder="Phone"
        />
      </label>
      <label>
        Email
        <input
          name="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          type="email"
          placeholder="Email"
        />
      </label>
      <label>
        Program
        <select
          name="program"
          value={program}
          onChange={(event) => setProgram(event.target.value)}
        >
          <option value="">-- None --</option>
          <option value="Web Dev">Web Dev</option>
          <option value="UXUI">UXUI</option>
          <option value="Data">Data</option>
        </select>
      </label>
      <label>
        Graduated
        <input
          checked={graduated}
          onChange={(event) => setGraduated(event.target.checked)}
          name="graduated"
          type="checkbox"
        />
      </label>
      <button type="submit">Add Student</button>
    </form>
  );
}