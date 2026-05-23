"use client";
import { useRef } from 'react';
import './TeamCard.css';

export default function TeamCard({ 
    name = "NAME", 
    designation = "DESIGNATION", 
    imgSrc = "/Assets/noimage.png",
    instagram = "#",
    linkedin = "#",
    facebook = "#",
}) {
    const cardRef = useRef(null);

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const card = cardRef.current;
        const rect = card.getBoundingClientRect();
        const cardX = rect.left + rect.width / 2;
        const cardY = rect.top + rect.height / 2;
        
        let xAxis = (e.clientX - cardX) / 5;
        let yAxis = -(e.clientY - cardY) / 5;
        
        card.style.transform = `perspective(1000px) rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
    };

    const handleMouseLeave = () => {
        if (!cardRef.current) return;
        const card = cardRef.current;
        card.style.transform = `perspective(1000px) rotateY(0deg) rotateX(0deg)`;
        card.style.transition = `transform 0.5s ease`;
    };

    const handleMouseEnter = () => {
        if (!cardRef.current) return;
        const card = cardRef.current;
        card.style.transition = `none`;
    };

    return (
        <div 
            className="team-card" 
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onMouseEnter={handleMouseEnter}
        >
            <div className="team-inner-card">
                <div 
                    className="team-img" 
                    style={{ backgroundImage: `url(${imgSrc})` }}
                ></div>
                <h3>{name}</h3>
                <p>{designation}</p>
                <div className="team-social-links">
                    <a href={instagram}><i className="fa-brands fa-instagram"></i></a>
                    <a href={linkedin}><i className="fa-brands fa-linkedin-in"></i></a>
                    <a href={facebook}><i className="fa-brands fa-facebook-f"></i></a>
                </div>
            </div>
        </div>
    );
}
