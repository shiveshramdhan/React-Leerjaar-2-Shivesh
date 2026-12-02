import { Link, NavLink, Outlet } from 'react-router';

const Navigation = () => {
  return (
    <>
      <header className="SiteHeader">
        <div className="HeaderInner">
          <Link className="Brand" to="/" aria-label="Leeshoek - home">
            <span className="BrandMark" aria-hidden="true">L</span>
            <span>leeshoek</span>
          </Link>
          <nav className="MainNav" aria-label="Hoofdnavigatie">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/about">Over ons</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>
        </div>
      </header>
      <Outlet />
    </>
  );
};

export default Navigation;