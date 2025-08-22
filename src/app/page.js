"use client";
import { useEffect, useState } from "react";
import { GoTrash } from "react-icons/go";
import { FaUser } from "react-icons/fa";
import Login from "./components/login/page";
import axios from "axios";

export default function Home() {
  const [todos, setTodos] = useState([]);

  const [selectedTodo, setSelectedTodo] = useState(null);
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/todos/")
      .then((res) => {
        setTodos(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const handleTodoClick = (todo) => {
    setSelectedTodo(todo);
  };

  const postTodoHandler = (newTodo) => {
    axios
      .post("http://127.0.0.1:8000/todos/", newTodo)
      .then((res) => {
        setTodos((prevTodo) => [...prevTodo, res.data]);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const addTodo = () => {
    if (!newTitle.trim()) return;
    const newItem = {
      title: newTitle,
      content: newDescription,
      priority: 1,
      is_done: false,
      user: 1,
    };
    postTodoHandler(newItem);
    setNewTitle("");
    setNewDescription("");
  };

  const handleDeleteTodo = (id) => {
    axios
      .delete(`http://127.0.0.1:8000/todos/${id}`)
      .then((res) => {
        setTodos((prevTodo) => prevTodo.filter((todo) => todo.id !== id));
        if (selectedTodo?.id === id) {
          setSelectedTodo(null);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const showModalClickHandler = (showLogin) => {
    if (!showLogin) {
      setShowLogin(true);
    }
  };

  return (
    <div className="container rtl py-5">
      <Login showLogin={showLogin} setShowLogin={setShowLogin} />

      <div className="header">
        <p className="h">لیست کارها</p>
        <button
          onClick={() => showModalClickHandler(showLogin)}
          className="user fs-3 align-self-center"
        >
          <FaUser />
        </button>
      </div>

      <div className="row">
        <div className="col-md-5">
          <ul className="list-group todo-list">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className={`li-todo list-group-item ${
                  selectedTodo?.id === todo.id ? "todo-selected" : ""
                }`}
                onClick={() => handleTodoClick(todo)}
              >
                <p>{todo.title}</p>
                <p className="c">
                  <GoTrash
                    className="Trash"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteTodo(todo.id);
                    }}
                  />
                </p>
              </li>
            ))}
          </ul>

          <div className="new-todo mt-4">
            <input
              type="text"
              className="form-control"
              placeholder="موضوع :"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />

            <textarea
              type="text"
              className="form-control"
              placeholder="توضیحات :"
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
            />
            <button className=" add" onClick={addTodo}>
              اضافه
            </button>
          </div>
        </div>

        <div className="col-md-7">
          {selectedTodo ? (
            <div className="todo-details shadow-sm">
              <h2 className="todo-title mb-3">{selectedTodo.title}</h2>
              <p>{selectedTodo.content}</p>
            </div>
          ) : (
            <div className="alert alert-info">کار مورد نظر را انتخاب کنید.</div>
          )}
        </div>
      </div>
    </div>
  );
}
