import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function BookDetail() {

  const { id } = useParams();
  const [book, setBook] = useState(null);

  const fetchBook = async () => {

    const res = await fetch(`http://localhost:3000/api/books/${id}`);
    const data = await res.json();

    setBook(data);
  };

  useEffect(() => {
    fetchBook();
  }, [id]);

  if (!book) return <p>Loading...</p>;

  return (
    <div>

      <h2>{book.title}</h2>

      <p>Author: {book.author}</p>
      <p>Quantity: {book.quantity}</p>
      <p>Location: {book.location}</p>

      <Link to={`/borrow/${book._id}`}>
        <button>Borrow</button>
      </Link>

    </div>
  );
}