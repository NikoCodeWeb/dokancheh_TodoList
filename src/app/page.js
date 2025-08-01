'use client'
import { useEffect, useState } from "react";
import { GoTrash } from "react-icons/go";
import { FaUser } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";

export default function Home() {
  const [todos, setTodos] = useState([
    { id: 1, title: 'ساخت لندینگ پیج دوکانچه', description: 'کامل کردن هدر سایت و قسمت اول' },
    { id: 2, title: 'ساخت سایت فروشگاه ساز', description: 'با توجه به قالب انتخابی آن را تکمیل کرده.' },
    { id: 3, title: ' ساخت حساب ورودکاربر', description: 'صفحه فرانت آن و اتصال api' }
  ])

  const [selectedTodo, setSelectedTodo] = useState(null)
  const [newTitle, setNewTitle] = useState("")
  const [newDescription, setNewDescription] = useState("")
 


  const handleTodoClick = (todo) => {
    setSelectedTodo(todo)
  }

  const addTodo = () => {
    if (!newTitle.trim()) return
    const newItem = {
      id: todos.length + 1,
      title: newTitle,
      description: newDescription,
    }
    setTodos([...todos, newItem])
    setNewTitle("")
    setNewDescription("")

  }

  const handleDeleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
    if (selectedTodo?.id === id) {
      setSelectedTodo(null)
    }
  }
  return (
    
    <div className="container rtl py-5">
      <div className="login-mdl">
       <button className="close"> <IoMdClose /> </button>
       
       <form className="div-login">
        <p className="p">ورود</p>
          <label htmlFor="username">نام کاربری</label>
          <input type="text" id="username"/>
          <label htmlFor="password">پسورد</label>
          <input type="password" id="password"/>
        </form>
        
       
      </div>
      <div className="header"><p className="h">لیست کارها</p>
      <button className="user fs-3 align-self-center"><FaUser/></button>
</div>

      <div className="row">
        <div className="col-md-5">
          <ul className="list-group todo-list">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className={`li-todo list-group-item ${selectedTodo?.id === todo.id ? "todo-selected" : ""}`}
                onClick={() => handleTodoClick(todo)}
              >
                <p>{todo.title}</p>
                <p className="c"><GoTrash className="Trash" onClick={() => handleDeleteTodo(selectedTodo?.id)} /></p>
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
            <button className=" add" onClick={addTodo}>اضافه</button>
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
    </div >
  )
}