const TaskList = ({ tasks, onDelete, onUpdate }) => {
  return (
    <ul>
      {tasks.map((task) => (
        <li key={task._id}>
          <span>{task.title}</span>
          <button onClick={() => onUpdate(task._id, { title: prompt("New title:", task.title) })}>
            Edit
          </button>
          <button onClick={() => onDelete(task._id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
};

export default TaskList;
