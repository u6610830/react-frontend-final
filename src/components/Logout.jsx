import { useEffect } from "react";

export default function Logout(){

  useEffect(()=>{

    fetch("http://localhost:3000/api/user/logout",{
      method:"POST",
      credentials:"include"
    }).then(()=>{
      alert("Logged out");
    });

  },[]);

  return <p>Logging out...</p>;
}