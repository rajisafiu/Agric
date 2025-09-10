import React, { useState } from 'react';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-green-700 text-white p-4">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold">RSK Agro</h1>
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        </div>
        <ul className="hidden md:flex gap-6">
          <li><a href="/">Home</a></li>
          <li><a href="/crops">Crops</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="md:hidden mt-2 space-y-2">
          <li><a href="/" onClick={() => setMenuOpen(false)}>Home</a></li>
          <li><a href="/crops" onClick={() => setMenuOpen(false)}>Crops</a></li>
          <li><a href="/contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
