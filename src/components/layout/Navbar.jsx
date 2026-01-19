import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FiShoppingCart, FiMenu, FiX } from "react-icons/fi";
import { useCart } from "../../context/CartContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { cartItems } = useCart();

  const linkClass = ({ isActive }) =>
    `hover:text-primary ${
      isActive ? "text-primary font-semibold" : "text-[#2F2F2F]"
    }`;

  const loginClass = ({ isActive }) =>
    `hidden md:block px-6 py-2.5 rounded-full text-sm font-medium ${
      isActive ? "bg-primary text-white" : "bg-[#22C55E] text-white"
    }`;

  return (
    <>
      {/* FIXED HEADER */}
      <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-sm">
        <div className="max-w-[1240px] mx-auto px-6 py-6 flex items-center justify-between">

          {/* Mobile Hamburger */}
          <button
            className="md:hidden text-[#1E1E1E]"
            onClick={() => setOpen(true)}
          >
            <FiMenu size={24} />
          </button>

          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white font-bold">
              D
            </div>
            <span className="text-lg font-semibold text-[#1E1E1E]">
              Delizioso
            </span>
          </NavLink>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10 text-[15px] font-medium">
            <NavLink to="/" className={linkClass}>Home</NavLink>
            <NavLink to="/menu" className={linkClass}>Menu</NavLink>
            <NavLink to="/about" className={linkClass}>About us</NavLink>
            <NavLink to="/order-online" className={linkClass}>Order online</NavLink>
            <NavLink to="/reservation" className={linkClass}>Reservation</NavLink>
            <NavLink to="/contact" className={linkClass}>Contact us</NavLink>
          </nav>

          {/* Right */}
          <div className="flex items-center gap-6">
            {/* CART */}
            <button className="relative text-[#1E1E1E] hover:text-primary">
              <FiShoppingCart size={20} />

              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-primary text-white text-[10px] flex items-center justify-center">
                  {cartItems.length}
                </span>
              )}
            </button>

            {/* LOGIN (DESKTOP) */}
            <NavLink to="/login" className={loginClass}>
              Log in
            </NavLink>
          </div>
        </div>
      </header>

      {/* SPACER */}
      <div className="h-[96px]" />

      {/* MOBILE DRAWER */}
      {open && (
        <div className="fixed inset-0 z-50 bg-black/40">
          <div className="bg-white w-72 h-full p-6">
            <div className="flex items-center justify-between mb-8">
              <span className="text-lg font-semibold">Menu</span>
              <button onClick={() => setOpen(false)}>
                <FiX size={24} />
              </button>
            </div>

            <ul className="space-y-6 text-[15px] font-medium text-[#2F2F2F]">
              {[
                { to: "/", label: "Home" },
                { to: "/menu", label: "Menu" },
                { to: "/about", label: "About us" },
                { to: "/order-online", label: "Order online" },
                { to: "/reservation", label: "Reservation" },
                { to: "/contact", label: "Contact us" },
              ].map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} onClick={() => setOpen(false)}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            {/* LOGIN (MOBILE) */}
            <NavLink
              to="/login"
              onClick={() => setOpen(false)}
              className="mt-10 block w-full text-center bg-[#22C55E] text-white py-3 rounded-full text-sm font-medium"
            >
              Log in
            </NavLink>
          </div>
        </div>
      )}
    </>
  );
}
