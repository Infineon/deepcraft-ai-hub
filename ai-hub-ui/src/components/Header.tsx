import React from 'react';
import infineonImage from '../assets/logo.svg';
import { useNavigate } from 'react-router-dom';

//react functional compoenent for the app header
const Header: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="header">
      <div className="header-container">
        <img
          className="header-img"
          src={infineonImage}
          alt="infenio logo"
          onClick={(event) => {
            event.preventDefault();
            window.open(`https://www.infineon.com`, '_blank', 'noopener');
          }}
        />
        <div className="header-title">
          <h4
            className="header-heading"
            onClick={(event) => {
              event.preventDefault();
              navigate('/');
            }}
          >
            {'DEEPCRAFT\u2122 AI Hub'}
          </h4>
        </div>
      </div>
    </div>
  );
};

export default Header;
