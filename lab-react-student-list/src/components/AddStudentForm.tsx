import { useState } from "react";

type AddStudentFormProps = {
  onAddStudent: (
    student: Omit<
      {
        _id: string;
        fullName: string;
        image: string;
        phone: string;
        email: string;
        program: string;
        graduated: boolean;
      },
      "_id"
    >,
  ) => void;
};

export default function AddStudentForm({ onAddStudent }: AddStudentFormProps) {
  const [fullName, setFullName] = useState("");
  const [image, setImage] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [program, setProgram] = useState("Web Dev");
  const [graduated, setGraduated] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddStudent({
      fullName,
      image,
      phone,
      email,
      program,
      graduated,
    });
    setFullName("");
    setImage("");
    setPhone("");
    setEmail("");
    setProgram("Web Dev");
    setGraduated(false);
  };

  return (
    <form className="add-student-form" onSubmit={handleSubmit}>
      <h2>Add Student</h2>
      <div>
        <label>Full Name:</label>
        <input
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />
      </div>
      <div>
        <label>Image URL:</label>
        <input
          type="url"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
      </div>
      <div>
        <label>Phone:</label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </div>
      <div>
        <label>Email:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div>
        <label>Program:</label>
        <select value={program} onChange={(e) => setProgram(e.target.value)}>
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
