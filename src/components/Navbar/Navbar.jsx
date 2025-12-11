import React from 'react'
import { NavLink , Link } from 'react-router-dom'
// import Style from './navbar.module.css'
import './navbar.module.css'

export default function Navbar() {
  return (
    <>
   <nav className="navbar navbar-expand-lg py-4 fixed-top">
  <div className="container">
    <Link className="navbar-brand py-2 text-uppercase fw-bold fs-1" to="">Start Framework</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-3">
        <li className="nav-item">
          <NavLink className="nav-link text-uppercase fw-bold fs-5  rounded-3" aria-current="page" to="about">About</NavLink>
        </li>
            <li className="nav-item">
          <NavLink className="nav-link text-uppercase fw-bold fs-5 rounded-3" aria-current="page" to="portfolio">Portfolio</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link text-uppercase fw-bold fs-5 rounded-3" aria-current="page" to="contact">Contact</NavLink>
        </li>
    
   
      
      </ul>

    </div>
  </div>
</nav>

    </>
  )
}
