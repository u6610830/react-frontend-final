import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Books from "./components/Books";
import BookDetail from "./components/BookDetail";
import Login from "./components/Login";
import Logout from "./components/Logout";
import BookBorrow from "./components/BookBorrow";

function App() {
  return (
    <Router>
      <Routes>

        <Route path="/" element={<Books />} />
        <Route path="/login" element={<Login />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/books/:id" element={<BookDetail />} />
        <Route path="/borrow/:id" element={<BookBorrow />} />

      </Routes>
    </Router>
  );
}

export default App;