
export default function Navbar() {
  return (
    <nav className="navbar">
      <a href="#home" className="logo">Brew & Bean<span>.</span></a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#menu">Our Menu</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </div>

      <a href="#menu" className="nav-button">
        Order Coffee
      </a>
    </nav>
  );
}
