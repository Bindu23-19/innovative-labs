import React from 'react'
import logo from '../assets/logo.svg'

export default function Header(){
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand">
          <img src={logo} alt="logo" className="logo" />
          <span className="brand-text">Innovative Labs</span>
        </div>
        <nav className="nav">
          <a href="#team">Software Team ▾</a>
          <a href="#services">Services</a>
          <a href="#tech">Technologies</a>
          <a href="#resources">Resources</a>
          <a href="#company">Company</a>
        </nav>
        <div className="cta-wrap">
          <button className="btn-outline">Get In Touch ↗</button>
        </div>
      </div>
    </header>
  )
}
