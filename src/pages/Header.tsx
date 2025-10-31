import React from "react";
import { FiBell, FiSearch } from "react-icons/fi";
import "../styles/Header.css";
import logo from "../Images/logo.png";
import box from "../Images/box.png";
import { useNavigate } from "react-router-dom";
const Header: React.FC = () => {
  const navigate = useNavigate();
  const userName = "Rajesh";
const handleClick = () => {
 navigate("/");
}
  return (
    <header className="header">
   
      <div className="header-left">
        <button className="menu-btn">
          <img src={box} alt="logo" />
        </button>

        <h2 className="logo">
         <img src={logo} alt="Logo" height={40} className="brand" onClick={handleClick}/>
        </h2>

        <div className="welcome-text">
          <p className="title">
            Welcome Back, <span className="username">{userName}</span>
          </p>
          <p className="subtitle">
            Hello, here you can manage your orders by zone
          </p>
        </div>
      </div>

    
      <div className="header-right">
      
        <div className="search-box">
          <FiSearch className="search-icon" />
          <input type="text" placeholder="Search..." />
        </div>
        <div className="d-col-data">
      <span className="round-circle"></span>
        <FiBell className="bell-icon" size={20} />
        </div>

   
        <div className="profile">
          <span className="profile-avatar">AD</span>
          <span className="profile-text">Profile</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
