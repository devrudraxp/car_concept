import React from 'react';

function Header({ onNavigate }) {
  const menu = ['Home', 'About', 'Products', 'Services', 'FAQs', 'Contact'];

  return (
    <header className="header">
      <h2 className="logo">CAR <span>CONCEPT</span></h2>

      <nav>
        {menu.map((item) => (
          <button key={item} onClick={() => onNavigate(item)}>
            {item}
          </button>
        ))}
      </nav>
    </header>
  );
}

export default Header;