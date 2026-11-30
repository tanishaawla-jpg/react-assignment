import "./App.css";
import { useState } from "react";
import StudentCard from "./StudentCard";

function App() {

  const [students, setStudents] = useState([
    { id: 1, name: "Rahul", age: 22, course: "Java" },
    { id: 2, name: "Priya", age: 21, course: "React" }
  ]);

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("Java");

  function handleSubmit(e) {
    e.preventDefault();

    const newStudent = {
      id: Date.now(),
      name: name,
      age: age,
      course: course
    };

    setStudents([...students, newStudent]);

    setName("");
    setAge("");
    setCourse("Java");
  }

  return (
    <div>
      <h1>Student Management System</h1>

      <h2>Add New Student</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Enter student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="number"
          placeholder="Enter age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
          min="1"
        />

        <br /><br />

        <select
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        >
          <option value="Java">Java</option>
          <option value="React">React</option>
          <option value="Python">Python</option>
        </select>

        <br /><br />

        <button type="submit">Add Student</button>

      </form>

      <hr />

      <h2>Student List ({students.length})</h2>

      {students.map((student) => (
        <StudentCard
          key={student.id}
          name={student.name}
          age={student.age}
          course={student.course}
        />
      ))}

    </div>
  );
}

export default App;
