import React from 'react';
type Priority = 'p1' | 'p2' | 'p3';
type Task = {
  id: number;
  title: string;
  complete: boolean;
  priority?: Priority;
};
function App() {
  const [tasks, setTasks] = React.useState<Task[]>([]);
  const [taskName, setTaskName] = React.useState('');
  const onAddTask = () => {
    const trimmedTaskName = taskName.trim();

    if (!trimmedTaskName) {
      return;
    }
    setTasks([
      ...tasks,
      {
        id: new Date().getTime(),
        title: trimmedTaskName,
        complete: false,
      },
    ]);
    setTaskName('');
  };
  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onAddTask();
    }
  };
  return (
    <div>
      <h1>Tasks</h1>
      <div>
        <label htmlFor="task-input">Task</label>
        <input
          id="task-input"
          type="text"
          placeholder="Enter a task"
          title="Task"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
          onKeyDown={onInputKeyDown}
        />
        <button onClick={onAddTask}>Add</button>
      </div>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>{task.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
