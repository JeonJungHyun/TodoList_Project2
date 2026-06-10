import { useEffect, useState } from "react";
import "./index.css";

const API_URL = "http://localhost:5000";

function App() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    getTodos();
  }, []);

  const getTodos = async () => {
    const response = await fetch(`${API_URL}/todos`);
    const data = await response.json();
    setTodos(data);
  };

  const addTodo = async () => {
    if (text.trim() === "") return;

    await fetch(`${API_URL}/todos`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text }),
    });

    setText("");
    getTodos();
  };

  const toggleTodo = async (id) => {
    await fetch(`${API_URL}/todos/${id}`, {
      method: "PATCH",
    });

    getTodos();
  };

  const deleteTodo = async (id) => {
    await fetch(`${API_URL}/todos/${id}`, {
      method: "DELETE",
    });

    getTodos();
  };

  return (
    <main className="min-h-screen bg-gray-100 flex justify-center items-start p-8">
      <section className="w-full max-w-md bg-white rounded-2xl shadow p-6">
        <h1 className="text-2xl font-bold text-center mb-6">
          React + Node TodoList
        </h1>

        <div className="flex gap-2 mb-6">
          <input
            className="flex-1 border border-gray-300 rounded-lg px-3 py-2"
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="할 일을 입력하세요"
          />
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
            onClick={addTodo}
          >
            추가
          </button>
        </div>

        <ul className="space-y-3">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center gap-2 border border-gray-200 rounded-lg p-3"
            >
              <span
                className={`flex-1 ${
                  todo.done ? "line-through text-gray-400" : ""
                }`}
              >
                {todo.text}
              </span>

              <button
                className="bg-green-600 text-white px-3 py-1 rounded"
                onClick={() => toggleTodo(todo.id)}
              >
                완료
              </button>

              <button
                className="bg-red-600 text-white px-3 py-1 rounded"
                onClick={() => deleteTodo(todo.id)}
              >
                삭제
              </button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default App;