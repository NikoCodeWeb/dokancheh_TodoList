"use client";
import { useState } from "react";
import { IoMdClose } from "react-icons/io";

export default function Login({ showLogin, setShowLogin }) {
  //   const [showLoginVar, setShowLoginVar] = useState(showLogin);

  const hideModalClickHandler = () => {
    setShowLogin(false);
  };

  return (
    <div className={`login-mdl ${showLogin ? "show-modal" : "hide-modal"}`}>
      <button className="close">
        {" "}
        <IoMdClose onClick={hideModalClickHandler} />{" "}
      </button>

      <form className="div-login ">
        <p className="p">ورود</p>
        <label htmlFor="username">نام کاربری</label>
        <input type="text" id="username" />
        <label htmlFor="password">پسورد</label>
        <input type="password" id="password" />
        <a>در حال حاضر اکانت ندارید؟ ایجاد حساب کاربری</a>
      </form>
    </div>
  );
}
