import React from "react";
import "./log.css";
import { Link } from "react-router-dom";
import { useSubmit } from "./customHook";

function RegisterPage() {
   const {submit}=useSubmit();
  return (
    <div>
      <form onSubmit={(e)=>submit(e)}>
        <h2>Register</h2>
        <>
          <label>Username</label>
          <input type="text" placeholder="Enter your name" />
        </>
        <>
          <label>E-mail</label>
          <input type="email" placeholder="e-mail"></input>
        </>
        <>
          <label >Password</label>
          <input type="password" placeholder="Password" />
        </>
        <input type="submit" className="sub" />
        <div className="endText">
          <span>already have an account?</span>
          <Link to="/login" style={{ color: "blue" }}> Login</Link>
        </div>
      </form>
    </div>
  );
}

export default RegisterPage;
