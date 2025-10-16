export default function TaskList({ tasks, onDelete }) {
  return (
    <ul className="task-list">
      {tasks.map(task => (
        <li key={task.id}>
          {task.title}
          <button onClick={() => onDelete(task.id)}>❌</button>
        </li>
      ))}
    </ul>
  );
}
