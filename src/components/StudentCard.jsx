import React from "react";
import Button from "./Button.jsx";
import Badge from "./Badge.jsx";

export default function StudentCard({ student, onDelete, onToggleStatus }) {
  const { id, name, course, grade, isPresent } = student;

  return (
    <div className="student-card">
      <h3>{name}</h3>
      <p>{course}</p>
      <p>Grade: {grade}</p>

      <div className="badges">
        <Badge type={isPresent ? "success" : "neutral"}>
          {isPresent ? "Present" : "Absent"}
        </Badge>

        {grade >= 90 && (
          <Badge type="warning">Top Performer</Badge>
        )}
      </div>

      <div className="student-actions">
        <Button onClick={() => onToggleStatus(id)}>
          {isPresent ? "Mark Absent" : "Mark Present"}
        </Button>

        <Button variant="danger" onClick={() => onDelete(id)}>
          Delete
        </Button>
      </div>
    </div>
  );
}