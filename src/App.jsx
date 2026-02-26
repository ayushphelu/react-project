import React, { useState } from "react";
import StudentCard from "./components/StudentCard.jsx";
import Button from "./components/Button.jsx";
import Input from "./components/Input.jsx";
import "./styles.css";

export default function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [grade, setGrade] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [showForm, setShowForm] = useState(true);

  const handleAddStudent = (e) => {
    e.preventDefault();
    if (!name || !course || !grade) return;

    const newStudent = {
      id: Date.now(),
      name,
      course,
      grade: Number(grade),
      isPresent: true,
    };

    setStudents([...students, newStudent]);

    setName("");
    setCourse("");
    setGrade("");
  };

  const handleDelete = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  const handleToggleStatus = (id) => {
    setStudents(
      students.map((s) =>
        s.id === id ? { ...s, isPresent: !s.isPresent } : s
      )
    );
  };

  const filteredStudents = students
    .filter((s) =>
      s.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((s) =>
      filter === "all"
        ? true
        : filter === "present"
        ? s.isPresent
        : !s.isPresent
    )
    .sort((a, b) =>
      sortBy === "name"
        ? a.name.localeCompare(b.name)
        : b.grade - a.grade
    );

  return (
    <div className="app-container">
      <h1>Student Directory</h1>

      <div className="toolbar">
        <Input
          label="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name"
        />

        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="present">Present</option>
          <option value="absent">Absent</option>
        </select>

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="name">Sort by Name</option>
          <option value="grade">Sort by Grade</option>
        </select>

        <Button onClick={() => setShowForm(!showForm)}>
          {showForm ? "Hide Form" : "Show Form"}
        </Button>
      </div>

      {showForm && (
        <form className="add-form" onSubmit={handleAddStudent}>
          <Input
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Student name"
          />
          <Input
            label="Course"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            placeholder="Course"
          />
          <Input
            label="Grade"
            type="number"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            placeholder="Grade"
          />
          <Button type="submit">Add Student</Button>
        </form>
      )}

      <div className="student-list">
        {filteredStudents.length === 0 ? (
          <p className="empty-state">
            {students.length === 0
              ? "No students yet."
              : "No results found."}
          </p>
        ) : (
          filteredStudents.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              onDelete={handleDelete}
              onToggleStatus={handleToggleStatus}
            />
          ))
        )}
      </div>
    </div>
  );
}