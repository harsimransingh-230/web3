import { FaBell, FaUserCircle, FaSearch } from "react-icons/fa";
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="header-left">
        <h2>Web3 Dashboard</h2>
      </div>

      <div className="header-center">
        <div className="search-box">
          <FaSearch />
          <input type="text" placeholder="Search..." />
        </div>
      </div>

      <div className="header-right">
        <button className="icon-btn">
          <FaBell />
        </button>

        <div className="profile">
          <FaUserCircle size={36} />
          <div>
            <h4>Harsimran</h4>
            <span>Developer</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;