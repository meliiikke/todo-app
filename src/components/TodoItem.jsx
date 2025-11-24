import React from "react";

const TodoItem = ({ todo, toggle, deleteTodo }) => {
  return (
    <div
      className="w-full flex items-center p-2 py-4 gap-2 border-b border-[#0C2B4E]  cursor-pointer select-none"
      onClick={() => toggle(todo.id)}
    >
      {todo.isComplete ? (
        <i className="bxr  bx-check-circle text-xl text-[#0C2B4E] "></i>
      ) : (
        <i className="bxr  bx-circle text-xl text-[#0C2B4E] "></i>
      )}
      <p className={`flex-1 ${todo.isComplete ? "line-through" : ""}`}>
        {todo.text}
      </p>
      <i
        className="bxr  bx-trash text-xl text-[#e01056] hover:scale-110 transition-all"
        onClick={() => deleteTodo(todo.id)}
      ></i>
    </div>
  );
};

export default TodoItem;
