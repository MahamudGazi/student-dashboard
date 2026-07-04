import { useState } from "react";

function StudentForm({ addStudent }) {
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [cgpa, setCgpa] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newStudent = {
      id: Date.now(),
      name,
      department,
      cgpa: Number(cgpa),
      isActive: true,
    };

    addStudent(newStudent);

    setName("");
    setDepartment("");
    setCgpa("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Student</h2>

      <input
        type="text"
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />
      <br />

      <input
        type="text"
        placeholder="Department"
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      />

      <br />
      <br />

      <input
        type="number"
        step="0.01"
        placeholder="CGPA"
        value={cgpa}
        onChange={(e) => setCgpa(e.target.value)}
      />

      <br />
      <br />

      <button type="submit">Add Student</button>
    </form>
  );
}

export default StudentForm;