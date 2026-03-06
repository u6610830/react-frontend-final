import { useState } from "react";
import { useParams } from "react-router-dom";

export default function BookBorrow(){

  const { id } = useParams();
  const [targetDate,setTargetDate] = useState("");

  const submitBorrow = async () => {

    const res = await fetch("http://localhost:3000/api/borrow",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      credentials:"include",
      body:JSON.stringify({
        bookId:id,
        targetDate
      })
    });

    const data = await res.json();

    alert(data.message);
  };

  return(
    <div>

      <h2>Borrow Book</h2>

      <input
        type="date"
        onChange={(e)=>setTargetDate(e.target.value)}
      />

      <button onClick={submitBorrow}>
        Submit Borrow Request
      </button>

    </div>
  );
}