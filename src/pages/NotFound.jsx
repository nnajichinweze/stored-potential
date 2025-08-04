// src/pages/NotFound.jsx
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="text-center py-20">
      <h1 className="text-5xl font-bold text-red-600 mb-4">404</h1>
      <p className="text-xl text-gray-700 mb-6">Oops! Page not found.</p>
      <Link
        to="/"
        className="text-blue-600 underline hover:text-blue-800 transition"
      >
        Go back to homepage
      </Link>
    </div>
  );
}

export default NotFound;
