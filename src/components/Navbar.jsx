import React from "react";
import { NavLink } from "react-router-dom";

const navItems = [
  { key: "buy-slots", label: "Buy Slots", to: "/buy-slots" },
  { key: "earnings", label: "Earnings", to: "/earnings" },
  { key: "referrals", label: "Referrals", to: "/referrals" },
  { key: "history", label: "History", to: "/history" },
  { key: "dashboard", label: "Dashboard", to: "/dashboard" },
];

function Navbar({}) {
  return (
    <>
      {/* Desktop / large screens: sidebar on the left */}
      <nav className="hidden lg:block bg-[#5C6DEF33] py-[9px] px-[49px] rounded-[18px]">
        <ul className="mx-auto max-w-[1200px] grid grid-cols-5">
          {navItems.map((item) => (
            <li key={item.key}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center justify-center py-[2px] rounded-[10px] gap-[10px] w-full text-sm font-bold ${
                    isActive ? "text-cyan border-[1px] border-cyan bg-[#5C6DEF33]" : "text-white"
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile: bottom app-like navbar */}
      <nav className="fixed bottom-0 inset-x-0 z-40 border-t border-black/10 bg-white/95 backdrop-blur lg:hidden">
        <ul className="mx-auto max-w-[1200px] grid grid-cols-5">
          {navItems.map((item) => (
            <li key={item.key}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center justify-center h-14 text-sm ${
                    isActive ? "text-primary font-medium" : "text-gray-700"
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

export default Navbar;


