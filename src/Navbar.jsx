import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-orange-600 text-white px-6 py-4 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-2xl font-bold">☕ CoffeeHouse</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 text-lg">
          <Link to="/">
            <li className="hover:text-yellow-300 cursor-pointer">CoffeeCard</li>
          </Link>
          <Link to="addCoffee">
            <li className="hover:text-yellow-300 cursor-pointer">Add Coffee</li>
          </Link>
          <Link to="signIn">
            <li className="hover:text-yellow-300 cursor-pointer">SignIn</li>
          </Link>
          <Link to="signUp">
            <li className="hover:text-yellow-300 cursor-pointer">SignUp</li>
          </Link>
        </ul>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <ul className="md:hidden mt-4 flex flex-col gap-4 bg-orange-700 p-4 rounded-lg text-lg">
          <Link to="/">
            <li className="hover:text-yellow-300 cursor-pointer">Home</li>
          </Link>
          <Link to="addCoffee">
            <li className="hover:text-yellow-300 cursor-pointer">Menu</li>
          </Link>
          <Link to="/about">
            <li className="hover:text-yellow-300 cursor-pointer">About</li>
          </Link>
          <Link to="/contact">
            <li className="hover:text-yellow-300 cursor-pointer">Contact</li>
          </Link>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
