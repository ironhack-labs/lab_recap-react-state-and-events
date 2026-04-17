// Iteration 2:
import { useState } from "react";


const AddStudentForm = (props: AddStudentFormProps) => { // ponemos props: a cambio de {}
  // Estados independientes para cada campo
  const [fullName, setFullName] = useState<string>("");
  const [image, setImage] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [program, setProgram] = useState<string>("Web Dev"); // Valor inicial por defecto
  const [graduated, setGraduated] = useState<boolean>(false);


  const handleSubmit = (e) => {
    e.preventDefault(); // Evita que la página se recargue al enviar el formulario

    // Creamos el objeto con los datos del estado
    const newStudent = {
      _id: crypto.randomUUID(), // Genera un ID único tipo "123e4567-e89b..."
      fullName,
      image,
      phone,
      email,
      program,
      graduated,
      graduationYear: 2024 // Opcional, para que no dé error de tipo
    };

    // Ejecutamos la función que nos pasó el Padre, usamos props., si usamos {} no sería necesario poner props.
    props.onAddStudent(newStudent); 

    // Limpiamos el formulario
    setFullName("");
    setImage("");
    setPhone("");
    setEmail("");
    setProgram("Web Dev");
    setGraduated(false);
  };


  return (
    //El onSubmit se ejecuta al hacer click en el botón de tipo "submit" la función handleSubmit
    <form onSubmit={handleSubmit} className="add-student-form"> 
      <span>Add a Student</span>
      <div>
        <label>
          Full Name
          <input 
            type="text" 
            value={fullName} 
            onChange={(e) => setFullName(e.target.value)} 
            placeholder="Bradd Pitt"
          />
        </label>

        <label>
          Profile Image
          <input 
            type="url" 
            value={image} 
            onChange={(e) => setImage(e.target.value)} 
            placeholder="https://..."
          />
        </label>

        <label>
          Phone
          <input 
            type="tel" 
            value={phone} 
            onChange={(e) => setPhone(e.target.value)} 
            placeholder="123-456-789"
          />
        </label>

        <label>
          Email
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            placeholder="example@mail.com"
          />
        </label>

        <label>
          Program
          <select value={program} onChange={(e) => setProgram(e.target.value)}>
            <option value="">-- None --</option>
            <option value="Web Dev">Web Dev</option>
            <option value="UX/UI">UX/UI</option>
            <option value="Data">Data</option>
          </select>
        </label>

        <label>
          Graduated
          <input 
            type="checkbox" 
            checked={graduated} 
            onChange={(e) => setGraduated(e.target.checked)} 
          />
        </label>

        <button type="submit">Add Student</button>
      </div>
    </form>
  );
};

export default AddStudentForm;