import { NavLink } from "react-router-dom";

import { logo } from "../assets/images";

const Navbar = () => {
  return (
    <header className='header' role='banner'>
      <NavLink to='/' aria-label='Go to home page'>
        <img src={logo} alt='Lagumesh Portfolio Logo' className='w-18 h-18 object-contain' />
      </NavLink>
      <nav className='flex text-lg gap-7 font-medium' role='navigation' aria-label='Main navigation'>
        <NavLink 
          to='/about' 
          className={({ isActive }) => isActive ? "text-blue-600" : "text-black" }
          aria-label='About me'
        >
          About
        </NavLink>
        <NavLink 
          to='/projects' 
          className={({ isActive }) => isActive ? "text-blue-600" : "text-black"}
          aria-label='View my projects'
        >
          Projects
        </NavLink>
      </nav>
    </header>
  );
};

export default Navbar;
