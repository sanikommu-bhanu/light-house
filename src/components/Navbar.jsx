import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">DvLighthouse</div>
      <ul className="nav-items">
        <li><a href="#hero">Home</a></li>
        <li><a href="#section2">Beam</a></li>
        <li><a href="#section1">Ships</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
