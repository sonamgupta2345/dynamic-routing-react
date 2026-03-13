import React from "react";
import { ShoppingCart, Search, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const location = useLocation();

  const items = [
    {
      path:"/",
      title: "Home"
    },
    {
      path:"/about",
      title:"About"
    },
    {
      path:"/contact",
      title:"Contact"
    },
    {
       path:"/shop",
       title:"Shop"
    }
  ]
  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-600">
          ShopNow
        </h1>

        {/* Search Bar */}
        <div className="hidden md:flex items-center border rounded-lg overflow-hidden w-1/3">
          <input
            type="text"
            placeholder="Search products..."
            className="w-full px-4 py-2 outline-none"
          />
          <button className="bg-blue-600 px-4 py-2 text-white">
            <Search size={18} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center space-x-6">
          {
            items.map((data, index)=>{
              const active = location.pathname == data.path
              console.log(active)
            return( <Link to={data.path} key={index} className={`${active ? "bg-emerald-500 font-bold text-white" : ""}   px-2 py-1 rounded-2xl`}>{data.title}</Link>
          )
         })
          }
        </nav>
        {/* Icons */}
        <div className="flex items-center space-x-5">
          
          {/* User Icon */}
          <button className="hover:text-blue-600">
            <User size={22} />
          </button>

          {/* Cart Icon */}
          <div className="relative cursor-pointer hover:text-blue-600">
            <ShoppingCart size={22} />
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
              3
            </span>
          </div>

        </div>

      </div>
    </header>
  );
}