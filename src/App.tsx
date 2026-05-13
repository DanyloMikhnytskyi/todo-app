import React from 'react';
import type { Task } from './types';
import AddTask from './AddTask';
import TaskList from './TaskList';
import TaskListItem from './TaskListItem';

function App() {
  console.log('App rendered');

  const [tasks, setTasks] = React.useState<Task[]>([]);
  const onAddTask = (taskName: string) => {
    setTasks([
      ...tasks,
      {
        id: new Date().getTime(), // Not a great way to generate IDs
        title: taskName,
        isCompleted: false,
      },
    ]);
  };
  return (
    <div>
      <h1>Tasks</h1>
      <div>
        <AddTask onAddTask={onAddTask} />
      </div>
      <TaskList>
        {tasks.map((task) => (
          <TaskListItem key={task.id}> {task.title}</TaskListItem>
        ))}
      </TaskList>
    </div>
  );
}

export default App;
