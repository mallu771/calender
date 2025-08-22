import React, { useState } from "react";
import { Task, Category } from "../types/task";
import { useTaskContext } from "../context/TaskContext";
import { format } from "date-fns";

type Props = {
  start: Date;
  end: Date;
  onClose: () => void;
};

const TaskModal: React.FC<Props> = ({ start, end, onClose }) => {
  const { addTask } = useTaskContext();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<Category>("To Do");

  const handleSubmit = () => {
    if (!title) return;
    const task: Task = {
      id: Date.now().toString(),
      title,
      start: start.toISOString(),
      end: end.toISOString(),
      category,
    };
    addTask(task);
    onClose();
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h3>Create Task</h3>
        <p>
          {format(start, "MMM d")} → {format(end, "MMM d")}
        </p>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Task title"
        />
        <select value={category} onChange={(e) => setCategory(e.target.value as Category)}>
          <option>To Do</option>
          <option>In Progress</option>
          <option>Review</option>
          <option>Completed</option>
        </select>
        <div className="modal-actions">
          <button onClick={handleSubmit}>Save</button>
          <button onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default TaskModal;
