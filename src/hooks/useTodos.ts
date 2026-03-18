import { useCallback, useState } from "react";
import type { IForms, ITodo } from "../types/ITodos";
import type { IUpdating } from "../types/ITodos";
import { nanoid } from "nanoid";



const useTodos = () => {
  const [todos, setTodos] = useState<ITodo[]>([]);
  const [formData, setFormData] = useState<IForms>({
    title:'',desc:""
  });
  const [isUpdating, setIsUpdating] = useState<IUpdating>({ status: false, id: '' });

  const createTodo = useCallback(() => {
    if (!formData.title.trim() || !formData.desc.trim()) {
      return;
    }
    if (isUpdating.status) {
      if (!isUpdating.id) return;
      handleEdges();
      setTodos((prev) =>
        prev.map((item) => item.id === isUpdating.id ?
          {
            ...item,
            title: formData.title.trim(),
            desc: formData.desc.trim(),
            isUpdated: true,
          }
          : item
        )
      );

      setIsUpdating({ status: false, id: '' });
      resetFormValues();
      return;
    }

    const formBody: ITodo = {
      title: formData.title.trim(),
      desc: formData.desc.trim(),
      isCompleted: false,
      isUpdated: false,
      completedAt: null,
      id: nanoid()
    };
    resetFormValues();
    if (!todos) {
      setTodos([formBody]);
      return;
    }
    setTodos([...todos, formBody]);
  }, [formData]);

  const updateTodo = (id: string) => {
    if (!todos) return;
    const todo = todos.find((ele) => ele.id == id);
    if (!todo) return;
    if (todo.isCompleted) return;
    setFormData({title:todo.title,desc:todo.desc});
    setIsUpdating({ status: true, id });
  };

  const deleteTodo = (id: string) => {
    handleEdges()
    const filteredTodos = todos.filter((todo) => {
      return todo.id !== id;
    });
    setTodos(filteredTodos);
  };

  const markComplete = (id: string) => {
    handleEdges()
    setTodos((prev) =>
      prev.map((item) => item.id === id ? {
        ...item,
        isCompleted:!item.isCompleted,
        completedAt: !item.isCompleted ? new Date().toISOString() : null
      }
        : item
      )
    );
    // console.log('toggled')
  }


  //utility fns
  const resetFormValues = () => {
    setFormData({title:'',desc:""});
  };

  const handleEdges = () => {
    if (!todos || todos.length === 0) {
      console.log('todo error here')
      return;
    }
  }


  return {
    todos,
    setTodos,
    createTodo,
    updateTodo,
    deleteTodo,
    markComplete,
    formData,
    setFormData,
    isUpdating,
    setIsUpdating,
  };
};

export default useTodos;
