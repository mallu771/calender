import React from "react";
import { Task } from "../types/task";

const TaskBar: React.FC<{ task: Task }> = ({ task }) => {
  const color =
    task.category === "To Do"
      ? "#007bff"
      : task.category === "In Progress"
      ? "#ffc107"
      : task.category === "Review"
      ? "#17a2b8"
      : "#28a745";

  return (
    <div
      className="task-bar"
      style={{ background: color }}
    >
      {task.title}
    </div>
  );
};

export default TaskBar;
