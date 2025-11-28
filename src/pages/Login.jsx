import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login(){
  const [userid, setUserid] = useState("");
  const [pass, setPass] = useState("");
  const nav = useNavigate();

  const handleLogin = (e)=>{
    e.preventDefault();

    if(userid === "student" && pass === "123"){
      localStorage.setItem("studentAuth","yes");
      nav("/dashboard");
    } else {
      alert("Invalid Username or Password");
    }
  };

  return(
    <div className="login-wrapper">
      <div className="login-container">

        <div className="login-title">Welcome to Student Login Portal</div>
        <div className="login-subtitle">Please enter your credentials</div>

        <form onSubmit={handleLogin}>
          <input 
            className="input" 
            placeholder="User ID"
            value={userid}
            onChange={(e)=>setUserid(e.target.value)}
          />

          <input 
            className="input" 
            type="password"
            placeholder="Password"
            value={pass}
            onChange={(e)=>setPass(e.target.value)}
          />

          <button className="btn" type="submit">Login</button>
        </form>

      </div>
    </div>
  );
}
