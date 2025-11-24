import React, { useEffect, useRef, useState } from "react";
import TodoItem from "./TodoItem";

const Todo = () => {
  const [todos, setTodos] = useState(
    localStorage.getItem("todos")
      ? JSON.parse(localStorage.getItem("todos"))
      : []
  );

  const data = useRef();

  const addTodos = () => {
    const inputText = data.current.value.trim();

    if (inputText == "") {
      return null;
    }

    const newTodo = {
      id: todos.length + 1,
      text: inputText,
      isComplete: false,
    };

    data.current.value = "";

    setTodos((prev) => [...prev, newTodo]);
  };

  const toggle = (id) => {
    setTodos((prevTodos) => {
      return prevTodos.map((todo) => {
        if (todo.id == id) {
          return { ...todo, isComplete: !todo.isComplete };
        }

        return todo;
      });
    });
  };

  const deleteTodo = (id) => {
    setTodos((prevTodos) => {
      return prevTodos.filter((todo) => todo.id !== id);
    });
  };

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <div className="place-self-center bg-[#F4F4F4] w-[450px] h-[600px] p-12 flex flex-col gap-8 rounded-lg">
      {/* Title */}
      <h1 className="text-2xl font-semibold tracking-wider flex items-center gap-3 ">
        <i className="bxr  bx-calendar-heart"></i>
        Todo App
      </h1>

      {/* Search */}

      <div className="flex bg-[#CBCBCB]  items-center  rounded-full ">
        <input
          ref={data}
          type="text"
          className="border-none outline-none p-3.5 flex-1 bg-transparent placeholder:text-[#1A3D64]"
          placeholder="Yeni bir görev gir.!"
          onKeyDown={(e) => {
            if (e.key === "Enter") addTodos();
          }}
        />
        <div
          className="bg-[#0C2B4E] h-full w-14 flex justify-center items-center rounded-r-full cursor-pointer"
          onClick={() => addTodos()}
        >
          <i
            className="bx bx-plus text-2xl text-[#CBCBCB] 
       "
          ></i>
        </div>
      </div>
      {/* List */}
      <div className="mt-5">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            toggle={toggle}
            deleteTodo={deleteTodo}
          />
        ))}
      </div>
    </div>
  );
};

export default Todo;
