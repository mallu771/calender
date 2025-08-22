import React, { useState } from "react";
import { useCalendar } from "../hooks/useCalendar";
import { useTaskContext } from "../context/TaskContext";
import TaskBar from "./TaskBar";
import TaskModal from "./TaskModal";

type Props = { current: Date };

const CalendarGrid: React.FC<Props> = ({ current }) => {
  const { weeks, monthLabel } = useCalendar(current);
  const { tasks } = useTaskContext();
  const [selection, setSelection] = useState<{ start: Date; end: Date } | null>(null);

  const handleDayClick = (day: Date) => {
    if (!selection) {
      setSelection({ start: day, end: day });
    } else {
      const start = selection.start < day ? selection.start : day;
      const end = selection.start < day ? day : selection.start;
      setSelection({ start, end });
    }
  };

  return (
    <div className="calendar">
      <h2 className="month-label">{monthLabel}</h2>
      <div className="grid">
        {weeks.map((week, wi) => (
          <div key={wi} className="week-row">
            {week.map((day, di) => (
              <div
                key={di}
                className={`day-cell ${
                  selection &&
                  day >= selection.start &&
                  day <= selection.end
                    ? "selected"
                    : ""
                }`}
                onClick={() => handleDayClick(day)}
              >
                <span className="date">{day.getDate()}</span>
                {tasks
                  .filter(
                    (t) =>
                      new Date(t.start) <= day && new Date(t.end) >= day
                  )
                  .map((t) => (
                    <TaskBar key={t.id} task={t} />
                  ))}
              </div>
            ))}
          </div>
        ))}
      </div>

      {selection && selection.start !== selection.end && (
        <TaskModal
          start={selection.start}
          end={selection.end}
          onClose={() => setSelection(null)}
        />
      )}
    </div>
  );
};

export default CalendarGrid;
