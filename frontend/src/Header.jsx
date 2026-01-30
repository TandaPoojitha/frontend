import React from 'react'

function Header() {
  return (
    <header className="site-header">
      <div className="site-brand">
        <img className="logo-img" src="https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_t.png" alt="brand" />
        <div>
          <div className="brand-name">Aesthetic Shop</div>
          <div style={{fontSize:'0.75rem',opacity:0.8}}>Quality goods</div>
        </div>
      </div>

      <nav className="nav-links">
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Support</a>
        <a href="#">Signup</a>
      </nav>

      <div style={{display:'flex',alignItems:'center',gap:'0.75rem'}}>
        <input className="search" placeholder="Search products..." />
        <button className="cart-btn">Cart <span className="cart-badge">0</span></button>
      </div>
    </header>
  )
}

export default Header