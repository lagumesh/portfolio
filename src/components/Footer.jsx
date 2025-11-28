import { Link } from "react-router-dom";

import { socialLinks } from "../constants";

const Footer = () => {
  return (
    <footer className='footer font-poppins' role='contentinfo'>
      <hr className='border-slate-200' />

      <div className='footer-container'>
        <p>
          © 2025 <strong>Lagumesh</strong>. All rights reserved.
        </p>

        <div className='flex gap-3 justify-center items-center' role='navigation' aria-label='Social media links'>
          {socialLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.link} 
              target='_blank'
              rel='noopener noreferrer'
              aria-label={`Visit my ${link.name} profile`}
            >
              <img
                src={link.iconUrl}
                alt={`${link.name} icon`}
                className='w-6 h-6 object-contain'
                loading='lazy'
                width='24'
                height='24'
              />
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
