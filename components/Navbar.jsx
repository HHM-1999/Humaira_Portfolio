"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import logo from "../app/favicon.ico"

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(false)

  const handleMenu = () => {
    setOpenMenu(!openMenu)
  }

  const closeMenu = () => {
    setOpenMenu(false)
  }

  return (
    <nav className="navbar navbar-expand-lg fixed-top custom-navbar">
      <div className="container">

        {/* Logo */}
        <Link
          className="navbar-brand d-flex align-items-center"
          href="/"
          onClick={closeMenu}
        >
          <div className="logo-circle me-2">
            <Image
              src={logo}
              alt="Humaira Hossain"
              title="Humaira Hossain"
              width={40}
              height={40}
            />
          </div>

          <div>
            <div className="fw-bold text-white">
              Humaira Hossain Methela
            </div>

            <small className="text-muted">
              React & Next js Developer
            </small>
          </div>
        </Link>

        {/* Toggle */}
        <button
          className="navbar-toggler text-white border-0 shadow-none"
          type="button"
          onClick={handleMenu}
        >
          ☰
        </button>

        {/* Menu */}
        <div
          id="navMenu"
          className={`navbar-collapse justify-content-end ${openMenu ? "d-block" : "d-none"
            } d-lg-flex`}
        >
          <ul className="navbar-nav nav-pill">

            <li className="nav-item">
              <Link
                className="nav-link active"
                href="/"
                onClick={closeMenu}
              >
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link"
                href="#about"
                onClick={closeMenu}
              >
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link"
                href="#experience"
                onClick={closeMenu}
              >
                Experience
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link"
                href="#skills"
                onClick={closeMenu}
              >
                Skills
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link"
                href="#projects"
                onClick={closeMenu}
              >
                Projects
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link"
                href="#contact"
                onClick={closeMenu}
              >
                Contact
              </Link>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  )
}