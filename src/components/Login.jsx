import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login(){

  const navigate = useNavigate();

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleLogin = async () => {

    const res = await fetch("http://localhost:3000/api/user/login",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      credentials:"include",
      body:JSON.stringify({
        email,
        password
      })
    });

    const data = await res.json();

    alert(data.message);

    if(res.status === 200){
      navigate("/");   // redirect to books page
    }
  };

  return(
    <div>

      <h2>Login</h2>

      <input
        placeholder="email"
        onChange={(e)=>setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="password"
        onChange={(e)=>setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>
        Login
      </button>

    </div>
  );
}