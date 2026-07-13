import { Link } from "react-router-dom"

const Header = () => (
    <header className="flex items-center justify-between px-6 py-4 bg-gray-900 text-white">
    
    {/* Logo */}
    <div className="text-xl font-bold text-amber-400 ">
      <Link to="/">🪙 CriptoApp</Link>
    </div>

    {/* Menú */}
    <nav className="flex gap-6">
      <Link to="/" className="hover:text-amber-400 transition-colors">
        Overview
      </Link>
      <Link to="/watchlist" className="hover:text-amber-400 transition-colors">
        Watchlist
      </Link>
    </nav>

  </header>
)

export default Header