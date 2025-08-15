import React from "react";
import { Link } from "react-router-dom";
import { useSubmit } from "./customHook";

function LoginPage() {
    const {submit}=useSubmit();
  


  
  return (
    <div>
      <form onSubmit={(e)=>submit(e)}>
        <h2>Login</h2>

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
          <span>Create New account?</span>
          <Link to="/register" style={{ color: "blue" }}>
            Register
          </Link>
        </div>
      </form>
    </div>
  );
}

export default LoginPage;
