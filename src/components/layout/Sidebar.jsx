import { useState } from "react";
import {
  FaBars,
  FaHome,
  FaExchangeAlt,
  FaSearch,
  FaWallet,
  FaUsers,
  FaInfinity,
  FaColumns,
} from "react-icons/fa";

import "./Sidebar.css";

const Sidebar = ({ active, onSelect }) => {
  const [open, setOpen] = useState(true);

  const menuItems = [
    {
      title: "ERC20 Dashboard",
      icon: <FaHome />,
    },
    {
      title: "Token Swap",
      icon: <FaExchangeAlt />,
    },
    {
      title: "Transaction Explorer",
      icon: <FaSearch />,
    },
    {
      title: "Wallet Connect",
      icon: <FaWallet />,
    },
    {
      title: "Employee Management",
      icon: <FaUsers />,
    },
    {
      title: "Infinite Scroll",
      icon: <FaInfinity />,
    },
    {
      title: "Kanban Board",
      icon: <FaColumns />,
    },
  ];

  return (
    <div className={`sidebar ${open ? "open" : "close"}`}>
      <div className="top">
        <h2>{open && "Dashboard"}</h2>

        <button onClick={() => setOpen(!open)}>
          <FaBars />
        </button>
      </div>

      <ul>
        {menuItems.map((item) => (
          <li
            key={item.title}
            className={active === item.title ? "active" : ""}
            onClick={() => onSelect(item.title)}
          >
            <span className="icon">{item.icon}</span>

            {open && <span>{item.title}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
