"use client";

import { useState, useEffect } from "react";
import "./gallery.css";
import Nav from "../components/nav";
import BackgroundVideo from "../components/BackgroundVideo";

interface PhotoItem {
    id: number;
    title: string;
    description: string;
    event: "LIFT OFF" | "ARES" | "MAZE RUNNER" | "WORKSHOPS";
    src: string;
}

const PHOTOS_DATA: PhotoItem[] = [
    {
        id: 0,
        title: "Rocket Propulsion Launch",
        description: "A water rocketry module blasting off from the launch grid during Lift Off, showcasing high stability and pressurized propulsion design.",
        event: "LIFT OFF",
        src: "https://images.unsplash.com/photo-1517976487492-5750f3195933?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 1,
        title: "Model Rocket Integration",
        description: "Engineering teams refining fins alignment and parachute deploy payloads on their water rocket prototypes under tight pressure checks.",
        event: "LIFT OFF",
        src: "https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 2,
        title: "Simulated Rover Scouting",
        description: "A prototype planetary explorer rover traversing dusty crater pathways in the ARES (Advanced Rover Simulation) terrain arena.",
        event: "ARES",
        src: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 3,
        title: "Planetary Base EVA",
        description: "Simulating planetary outpost repairs, backdropped by observational stars mapping systems during observational rover campaigns.",
        event: "ARES",
        src: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 4,
        title: "Autonomous Maze Navigation",
        description: "The autonomous Maze Runner robot scanning grid lines using infrared sensor arrays to find the absolute shortest mapping exit path.",
        event: "MAZE RUNNER",
        src: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 5,
        title: "Sensors & Controllers Assembly",
        description: "Participants soldering microcontroller pins, wire-routing ultrasonic transducers, and calibrating differential drive systems.",
        event: "MAZE RUNNER",
        src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 6,
        title: "Deep Space Telescope Talk",
        description: "ISRO aerospace directors lecturing on modular space telescopes, payload staging, and optical satellite networks in the main hall.",
        event: "WORKSHOPS",
        src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 7,
        title: "Computational Aerodynamics Camp",
        description: "Students designing, simulating, and testing model rocket nose-cones inside advanced virtual wind tunnels during hands-on hackathons.",
        event: "WORKSHOPS",
        src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&auto=format&fit=crop&q=80"
    }
];

const CATEGORIES = ["ALL PHOTOS", "LIFT OFF", "ARES", "MAZE RUNNER", "WORKSHOPS"] as const;

export default function GalleryPage() {
    const [activeTab, setActiveTab] = useState<typeof CATEGORIES[number]>("ALL PHOTOS");
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

    // Filtered list based on active tab
    const filteredPhotos = PHOTOS_DATA.filter((photo) => {
        if (activeTab === "ALL PHOTOS") return true;
        return photo.event === activeTab;
    });

    // Lightbox navigation
    const handleNext = () => {
        if (lightboxIndex === null) return;
        setLightboxIndex((prev) => (prev! + 1) % filteredPhotos.length);
    };

    const handlePrev = () => {
        if (lightboxIndex === null) return;
        setLightboxIndex((prev) => (prev! - 1 + filteredPhotos.length) % filteredPhotos.length);
    };

    const handleClose = () => {
        setLightboxIndex(null);
    };

    // Keyboard handlers for lightbox
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (lightboxIndex === null) return;
            if (e.key === "ArrowRight") {
                handleNext();
            } else if (e.key === "ArrowLeft") {
                handlePrev();
            } else if (e.key === "Escape") {
                handleClose();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [lightboxIndex, filteredPhotos]);

    // Intersection Observer for scroll-driven reveals (running when activeTab changes)
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                    }
                });
            },
            { threshold: 0.05 }
        );

        const elements = document.querySelectorAll(".scroll-reveal");
        elements.forEach((el) => observer.observe(el));

        return () => {
            elements.forEach((el) => observer.unobserve(el));
        };
    }, [activeTab]);

    return (
        <div className="gallery-body">
            <BackgroundVideo />
            <Nav name="gallery" />

            <div className="gallery-header">
                <h1 className="gallery-title">
                    <img 
                        src="https://see.fontimg.com/api/rf5/G33nm/MjNkMjgwZjljZTc1NDcxZjgzNDY2Zjk3ZDljZWNlMTkub3Rm/TlNTQyBHYWxsZXJ5/jumpers-3d-italic.png?r=fs&h=69&w=1250&fg=FFCC00&bg=FFFFFF&tb=1&s=55" 
                        alt="NSSC Gallery" 
                    />
                </h1>
            </div>
            
            <p className="gallery-subtitle">Reliving India's Premier Space Technology Moments</p>

            {/* Category Filter Tabs */}
            <div className="filter-tabs">
                {CATEGORIES.map((tab) => (
                    <button
                        key={tab}
                        className={`filter-btn ${activeTab === tab ? "active" : ""}`}
                        onClick={() => {
                            setActiveTab(tab);
                            setLightboxIndex(null);
                        }}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Images Grid */}
            <div className="gallery-grid-wrapper">
                <div className="gallery-grid">
                    {filteredPhotos.map((photo, index) => (
                        <div
                            key={photo.id}
                            className="gallery-card scroll-reveal"
                            onClick={() => setLightboxIndex(index)}
                        >
                            <img src={photo.src} alt={photo.title} />
                            <div className="gallery-card-overlay">
                                <span className="gallery-card-tag">{photo.event}</span>
                                <h3>{photo.title}</h3>
                                <p>{photo.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Lightbox Modal */}
            {lightboxIndex !== null && filteredPhotos[lightboxIndex] && (
                <div className="lightbox-overlay" onClick={handleClose}>
                    <button className="lightbox-arrow prev" onClick={(e) => { e.stopPropagation(); handlePrev(); }} title="Previous Image">
                        <i className="fa-solid fa-chevron-left"></i>
                    </button>

                    <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
                        <button className="lightbox-close" onClick={handleClose} title="Close Lightbox">
                            <i className="fa-solid fa-xmark"></i>
                        </button>
                        
                        <div className="lightbox-img-wrapper">
                            <img src={filteredPhotos[lightboxIndex].src} alt={filteredPhotos[lightboxIndex].title} />
                        </div>
                        
                        <div className="lightbox-caption">
                            <h2>{filteredPhotos[lightboxIndex].title}</h2>
                            <p>{filteredPhotos[lightboxIndex].description}</p>
                        </div>
                    </div>

                    <button className="lightbox-arrow next" onClick={(e) => { e.stopPropagation(); handleNext(); }} title="Next Image">
                        <i className="fa-solid fa-chevron-right"></i>
                    </button>
                </div>
            )}

            {/* Bottom Padding */}
            <div style={{ height: "100px" }}></div>
        </div>
    );
}
