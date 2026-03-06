import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Books() {

  const [books, setBooks] = useState([]);

  const fetchBooks = async () => {

    const res = await fetch("http://localhost:3000/api/books");
    const data = await res.json();

    setBooks(data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div>

      <h2>Books</h2>

      {books.map((book) => (

        <div key={book._id}>

          <p>{book.title}</p>
          <p>{book.author}</p>
          <p>Quantity: {book.quantity}</p>

          <Link to={`/books/${book._id}`}>
            <button>View Detail</button>
          </Link>

        </div>

      ))}

    </div>
  );
}