"use client";

import { useState } from "react";
import Link from "next/link";
import './Nav.css';

export default function Nav({name = ""}) {
    const [menuActive, setMenuActive] = useState(false);

    const toggleMenu = () => {
        setMenuActive(prev => !prev);
    };

    return (
        <nav className="navbar">
            <div className="nav-left">
                <div className="logo-wrapper">
                    <ul className="logolist">
                        <li className="logo"><img className="logo1" src="/Assets/website.webp" alt="NSSC Logo" /></li>
                        <li className="logo"><img className="logo4" src="/Assets/kgplogofull.png" alt="IIT KGP Logo" /></li>
                        <li className="logo isro-logo">
                            <img className="logo3" src="/Assets/ISROLogo.webp" alt="ISRO Logo" />
                            <div className="isro-text">Indian Space<br />Research Organisation</div>
                        </li>
                        <li className="logo"><img className="logo2" src="/Assets/WhatsApp Image 2026-05-15 at 1.11.25 PM.jpeg"
                                alt="Partner Logo" /></li>
                        {/* Duplicate first logo for smooth infinite scroll */}
                    </ul>
                </div>
            </div>

            <div className="nav-right">
                {/* Simple hamburger icon for phones */}
                <div className="hamburger" onClick={toggleMenu}>
                    &#9776;
                </div>
                <ul className={`nav-links ${menuActive ? 'active' : ''}`} id="nav-links">
                    <li id={name === "about" ? "contact" : ""}><Link href="/">ABOUT</Link></li>
                    <li id={name === "events" ? "contact" : ""}><Link href="/events">EVENTS</Link></li>
                    <li id={name === "guest-lectures" ? "contact" : ""}><Link href="/guest-lectures">GUEST LECTURES</Link></li>
                    <li id={name === "gallery" ? "contact" : ""}><Link href="/gallery">GALLERY</Link></li>
                    <li id={name === "schedule" ? "contact" : ""}><Link href="/schedule">SCHEDULE</Link></li>
                    <li id={name === "team" ? "contact" : ""}><Link href="/team">TEAM</Link></li>
                    <li id={name === "contact" ? "contact" : ""}><Link href="/contact">CONTACT</Link></li>
                </ul>
                <Link href="/register" className="btn-register">REGISTER</Link>
            </div>
        </nav>
    );
}