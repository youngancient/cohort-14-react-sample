
import "./App.css";
import { Todo } from "./components/todo";
import useTodos from "./hooks/useTodos";

// hooks => useState, useCallBack, useMemo, useContext, useEffect , useRef
// addTodo, deleteTodo, updateTodo, markTodoAsComplete, searchTodo
// custom hooks

function App() {
  const {
    todos,
    setTodos,
    formData,
    setFormData,
    isUpdating,
    createTodo,
    markComplete,
    updateTodo,
    deleteTodo
  } = useTodos();

  const handleTodoCreation = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    createTodo()
  };

  // const handleDelete =(id : string)=> {
  //   if(!todos){
  //     return;
  //   }
  //   const filteredTodos = todos.filter((todo) => {
  //     return todo.id !== id
  //   });
  //   setTodos(filteredTodos);
  // }

  return (
    <>
      <h1>Todos</h1>

      <form onSubmit={handleTodoCreation}>
        <input
          type="text"
          placeholder="title"
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setFormData({...formData, title:e.target.value})
          }
          value={formData.title}
        />
        <br />
        <input
          type="text"
          placeholder="type in your description"
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setFormData({...formData, desc:e.target.value})
          }
          value={formData.desc}
        />
        <br />
        <button type="submit">
          {isUpdating.status ? "Update Todo" : "Create todo"}
        </button>
      </form>

      <ul>
        {todos &&
          todos.map((todo) => (
            <Todo
              key={todo.id}
              // title={todo.title}
              // id={todo.id}
              // desc={todo.desc}
              // isCompleted={todo.isCompleted}
              // isUpdated={todo.isUpdated}
              {...todo}
              setTodos={setTodos}
              markComplete={()=> markComplete(todo.id)}
              handleUpdateTodo={() => updateTodo(todo.id)}
              handleDeleteTodo={() => deleteTodo(todo.id)}
            />
          ))}
      </ul>
      {/* <ul>
        <li>
          <p>{todos && todos[0].title}</p>
        </li>
        <li>
          <p>{todos && todos[1].title}</p>
        </li>
      </ul> */}
    </>
  );
}

export default App;
