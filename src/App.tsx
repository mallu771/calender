import React, { useState } from "react";
import CalendarGrid from "./components/CalendarGrid";
import { TaskProvider } from "./context/TaskContext";
import Filters from './components/Filters'

const App: React.FC = () => {
  const [current, setCurrent] = useState(new Date());

  return (
    <TaskProvider>
      <div className="app">
        
        <CalendarGrid current={current} />
      </div>
    </TaskProvider>
  );
};

export default App;
