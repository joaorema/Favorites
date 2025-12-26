
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200">
     
      <div className="flex items-center gap-8 p-4 font-mono text-[20px] max-w-7xl mx-auto">
        
        {/* Regular Links */}
        <Link to="/login" className="hover:text-blue-600 transition">
          Login
        </Link>
        <Link to="/home" className="hover:text-blue-600 transition">
          Home
        </Link>
        <Link to="/profile" className="hover:text-blue-600 transition">
          Profile
        </Link>

        
        <div className="relative group z-50">
          <button className="flex items-center gap-1 hover:text-blue-600 transition">
            Movies
            {/* Small arrow icon indicating dropdown */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mt-1" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
          </button>

          {/* Dropdown Content */}
          <div className="absolute left-0 mt-2 w-48 bg-white border border-gray-200 shadow-lg rounded-md overflow-hidden hidden group-hover:block">
            <Link to="/movies/search" className="block px-4 py-3 text-sm hover:bg-gray-50 text-gray-700">
              Search Movies
            </Link>
            <Link to="/movies/recent" className="block px-4 py-3 text-sm hover:bg-gray-50 text-gray-700">
              Recent Movies
            </Link>
            <Link to="/movies/best-rated" className="block px-4 py-3 text-sm hover:bg-gray-50 text-gray-700">
              Best Rated
            </Link>
          </div>
        </div>

        {/* --- SERIES DROPDOWN --- */}
        <div className="relative group z-50">
          <button className="flex items-center gap-1 hover:text-blue-600 transition">
            Series
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mt-1" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
          </button>

          {/* Dropdown Content */}
          <div className="absolute left-0 mt-2 w-48 bg-white border border-gray-200 shadow-lg rounded-md overflow-hidden hidden group-hover:block">
            <Link to="/series/search" className="block px-4 py-3 text-sm hover:bg-gray-50 text-gray-700">
              Search Series
            </Link>
            <Link to="/series/recent" className="block px-4 py-3 text-sm hover:bg-gray-50 text-gray-700">
              Recent Series
            </Link>
            <Link to="/series/best-rated" className="block px-4 py-3 text-sm hover:bg-gray-50 text-gray-700">
              Best Rated
            </Link>
          </div>
        </div>

      </div>
    </nav>
  );
}
