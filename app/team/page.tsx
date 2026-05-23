"use client";

import { useState } from "react";
import Nav from "../components/nav";
import BackgroundVideo from "../components/BackgroundVideo";
import TeamCard from "../components/teamcard";
import "./team.css";

export default function TeamPage() {
    // State to toggle section visibility exactly like toggleSection in js
    const [activeSection, setActiveSection] = useState('none');

    const toggleSection = (sectionName: string) => {
        setActiveSection(prev => prev === sectionName ? 'none' : sectionName);
    };

    return (
        <div style={{ position: 'relative', minHeight: '100vh', overflowX: 'hidden' }}>
            <BackgroundVideo />
            <Nav name="team" />

            <div className="SUPCONC" style={{ marginTop: '100px' }}>
                <h1 className="our-team">
                    <img src="https://see.fontimg.com/api/rf5/G33nm/MjNkMjgwZjljZTc1NDcxZjgzNDY2Zjk3ZDljZWNlMTkub3Rm/T3VyLVRlYW0/jumpers-3d-italic.png?r=fs&h=81&w=1250&fg=FF00AA&bg=FFFFFF&tb=1&s=65" alt="Our Team" />
                </h1>
            </div>

            <div className="buttons">
                <button className="galaxy-btn" onClick={() => toggleSection('heads')}>
                    <span className="galaxy-btn__content">
                        <span className="galaxy-btn__text">Heads</span>
                        <svg className="galaxy-btn__icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
                            <path fill="none" d="M0 0h24v24H0z"></path>
                            <path d="M13 14h-2a8.999 8.999 0 0 0-7.968 4.81A10.136 10.136 0 0 1 3 18C3 12.477 7.477 8 13 8V3l10 8-10 8v-5z" fill="currentColor"></path>
                        </svg>
                    </span>
                    <span className="galaxy-btn__glow"></span>
                    <span className="galaxy-btn__stars"></span>
                </button>
                <button className="galaxy-btn" onClick={() => toggleSection('subheads')}>
                    <span className="galaxy-btn__content">
                        <span className="galaxy-btn__text">sub-Heads</span>
                        <svg className="galaxy-btn__icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
                            <path fill="none" d="M0 0h24v24H0z"></path>
                            <path d="M13 14h-2a8.999 8.999 0 0 0-7.968 4.81A10.136 10.136 0 0 1 3 18C3 12.477 7.477 8 13 8V3l10 8-10 8v-5z" fill="currentColor"></path>
                        </svg>
                    </span>
                    <span className="galaxy-btn__glow"></span>
                    <span className="galaxy-btn__stars"></span>
                </button>
            </div>

            {/* Display heads section when toggled */}
            <div className="heads" style={{ display: activeSection === 'heads' ? 'grid' : 'none' }}>
                <h1 className="heads-title">
                    <img src="https://see.fontimg.com/api/rf5/zrrOa/YTM5OTUxNGM5OTVjNGJiZGFlYmYwMGU3ZmE2ZWRjN2Qub3Rm/SGVhZHM/jumpers-chrome-italic.png?r=fs&h=81&w=1250&fg=FF00AA&bg=FFFFFF&tb=1&s=65" alt="Heads" />
                </h1>
                <TeamCard name="Head Name" designation="HEAD DESIGNATION" />
                <TeamCard name="Head Name" designation="HEAD DESIGNATION" />
                <TeamCard name="Head Name" designation="HEAD DESIGNATION" />
                <TeamCard name="Head Name" designation="HEAD DESIGNATION" />
                <TeamCard name="Head Name" designation="HEAD DESIGNATION" />
                <TeamCard name="Head Name" designation="HEAD DESIGNATION" />
                <TeamCard name="Head Name" designation="HEAD DESIGNATION" />
                <TeamCard name="Head Name" designation="HEAD DESIGNATION" />
            </div>

            {/* Display sub-heads section when toggled */}
            <div className="sub-heads" style={{ display: activeSection === 'subheads' ? 'grid' : 'none' }}>
                <h1 className="heads-title">
                    <img src="https://see.fontimg.com/api/rf5/zrrOa/YTM5OTUxNGM5OTVjNGJiZGFlYmYwMGU3ZmE2ZWRjN2Qub3Rm/U3ViLUhlYWRz/jumpers-chrome-italic.png?r=fs&h=81&w=1250&fg=FF00AA&bg=FFFFFF&tb=1&s=65" alt="Sub-Heads" />
                </h1>
                <TeamCard name="Sub-Head Name" designation="SUB-HEAD DESIGNATION" />
                <TeamCard name="Sub-Head Name" designation="SUB-HEAD DESIGNATION" />
                <TeamCard name="Sub-Head Name" designation="SUB-HEAD DESIGNATION" />
                <TeamCard name="Sub-Head Name" designation="SUB-HEAD DESIGNATION" />
                <TeamCard name="Sub-Head Name" designation="SUB-HEAD DESIGNATION" />
                <TeamCard name="Sub-Head Name" designation="SUB-HEAD DESIGNATION" />
                <TeamCard name="Sub-Head Name" designation="SUB-HEAD DESIGNATION" />
                <TeamCard name="Sub-Head Name" designation="SUB-HEAD DESIGNATION" />
                <TeamCard name="Sub-Head Name" designation="SUB-HEAD DESIGNATION" />
                <TeamCard name="Sub-Head Name" designation="SUB-HEAD DESIGNATION" />
                <TeamCard name="Sub-Head Name" designation="SUB-HEAD DESIGNATION" />
                <TeamCard name="Sub-Head Name" designation="SUB-HEAD DESIGNATION" />
            </div>

            {/* Added padding to bottom so cards don't stick to edge of screen */}
            <div style={{ height: '100px' }}></div>
        </div>
    );
}
