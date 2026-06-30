import "./Header.css";
import { FaDog } from "react-icons/fa";

function Header() {
  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <FaDog className="dog-icon" />
          <h1>Dogs</h1>
        </div>

        <nav>
          <ul className="nav-links">
            <li><a href="#">Home</a></li>
            <li><a href="#">Breeds</a></li>
            <li><a href="#">Gallery</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </nav>

        <button className="btn">Explore</button>
      </div>
    </header>
  );
}

export default Header;