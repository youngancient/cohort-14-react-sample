import type { ITodo } from "../types/ITodos";


interface ITodoComp extends ITodo {
  setTodos: React.Dispatch<React.SetStateAction<ITodo[]>>;
  handleUpdateTodo: () => void;
  markComplete: () => void;
  handleDeleteTodo: () => void;
}

export const Todo: React.FC<ITodoComp> = ({
  title,
  id,
  desc,
  isCompleted,
  completedAt,
  isUpdated,
  markComplete,
  handleUpdateTodo,
  handleDeleteTodo
}) => {


  const formatDate = (iso?: string | null) => {
    if (!iso) return "";
    return new Date(iso).toLocaleString(undefined, {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
    });
  };

  return (
    <li key={id}>
      <h3>{title}</h3>
      <p>{desc}</p>
      <button type="button" onClick={handleDeleteTodo}>
        delete
      </button>
      <button 
      type="button" 
      onClick={handleUpdateTodo}>update</button>
      <input
        type="checkbox"
        checked={isCompleted}
        onChange={markComplete}
        style={{cursor:"pointer"}}
      />
      {isCompleted && <p style={{ fontSize: '12px' }}>Completed: "Yes" </p>}
      {isUpdated && <p style={{ fontSize: '12px' }}>Updated: {isUpdated && "Yes"}</p>}
      {completedAt !== null && <p style={{ fontSize: '12px' }}>completed at: {formatDate(completedAt)}</p>}
    </li>
  );
};
