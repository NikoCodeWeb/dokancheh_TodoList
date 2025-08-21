"use client";
import { useEffect, useState } from "react";
import { GoTrash } from "react-icons/go";
import { FaUser } from "react-icons/fa";
import Login from "./components/login/page";

export default function Home() {
  const [todos, setTodos] = useState([
    {
      id: 1,
      title: "ساخت لندینگ پیج دوکانچه",
      description: "کامل کردن هدر سایت و قسمت اول",
    },
    {
      id: 2,
      title: "ساخت سایت فروشگاه ساز",
      description: "با توجه به قالب انتخابی آن را تکمیل کرده.",
    },
    {
      id: 3,
      title: " ساخت حساب ورودکاربر",
      description: "صفحه فرانت آن و اتصال api",
    },
  ]);
  useEffect(() =>{
    fetch('http://localhost:8000/api/todos/')
    .then(response => response.json())
    .then(data => setTodos(data));

  },[]);

 

  const [selectedTodo, setSelectedTodo] = useState(null);
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [showLogin, setShowLogin] = useState(false);

  const handleTodoClick = (todo) => {
    setSelectedTodo(todo);
  };

  const addTodo = async () => {
    const response = await fetch('http://localhost:8000/todos/', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      title: 'کار جدید',
      completed: false
    }),
  });
  const newTodo = await response.json();
  console.log('اضافه شد:', newTodo);
    if (!newTitle.trim()) return;
    const newItem = {
      id: todos.length + 1,
      title: newTitle,
      description: newDescription,
    };
    setTodos([...todos, newItem]);
    setNewTitle("");
    setNewDescription("");
  };

  const handleDeleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
    if (selectedTodo?.id === id) {
      setSelectedTodo(null);
    }
  };

  const showModalClickHandler = (showLogin) => {
    if(!showLogin){
      setShowLogin(true)
    }
  };

  return (
    <div className="container rtl py-5">
      <Login showLogin={showLogin} setShowLogin={setShowLogin}/>

      <div className="header">
        <p className="h">لیست کارها</p>
        <button
          onClick={ () => showModalClickHandler(showLogin) }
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
                    onClick={() => handleDeleteTodo(selectedTodo?.id)}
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
              <p>{selectedTodo.description}</p>
            </div>
          ) : (
            <div className="alert alert-info">کار مورد نظر را انتخاب کنید.</div>
          )}
        </div>
      </div>
    </div>
  );
}
