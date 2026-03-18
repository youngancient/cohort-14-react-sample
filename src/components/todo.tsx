export interface ITodo {
  title: string;
  id: string;
  desc: string;
  isCompleted: boolean;
  isUpdated: boolean;
}

interface ITodoComp extends ITodo {
  setTodos : React.Dispatch<React.SetStateAction<ITodo[] | null>>;
  todos : ITodo[] | null;
  handleUpdateTodo : () => void;
}

export const Todo: React.FC<ITodoComp> = ({
  title,
  id,
  desc,
  isCompleted,
  isUpdated,
  setTodos,
  todos,
  handleUpdateTodo
}) => {
  const handleDelete = (id: string) => {
    if (!todos) {
      return;
    }
    const filteredTodos = todos.filter((todo) => {
      return todo.id !== id;
    });
    setTodos(filteredTodos);
  };

  const handleToggleCompleted = (id: string) => {
    if (!todos) {
      return;
    }
    const updatedTodos = todos.map((todo) => {
      if (todo.id !== id) {
        return todo;
      }
      return {
        ...todo,
        isCompleted: !todo.isCompleted,
      };
    });
    setTodos(updatedTodos);
  };

  return (
    <li key={id}>
      <h3>{title}</h3>
      <p>{desc}</p>
      {isUpdated && <small>Updated</small>}
      <button type="button" onClick={() => handleDelete(id)}>
        delete
      </button>
      <button type="button" onClick={handleUpdateTodo}>update</button>
      <input
        type="checkbox"
        checked={isCompleted}
        onChange={() => handleToggleCompleted(id)}
      />
    </li>
  );
};
