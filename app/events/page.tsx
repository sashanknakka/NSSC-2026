"use client";

import { useState, useEffect, useRef } from "react";
import "./events.css";
import Nav from "../components/nav";
import BackgroundVideo from "../components/BackgroundVideo";

interface EventItem {
    id: number;
    title: string;
    description: string;
    tag: string;
    specs: string[];
    src: string;
}

const EVENT_ITEMS: EventItem[] = [
    {
        id: 0,
        title: "LIFT OFF (Water Rocketry)",
        description: "Design and fabricate a model water rocket propelled by pressurized water and air. Optimize structural stability, aerodynamic drag, launching angles, and parachute recovery systems to achieve maximum flight time, height, and perfect target landing accuracy.",
        tag: "TECHNICAL / ROCKETA",
        specs: ["Propulsion: Pressurized Water", "Max Pressure: 60 PSI", "Max Team Size: 4 Members"],
        src: "https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 1,
        title: "ARES (Planetary Rover)",
        description: "Develop a high-performance prototype planetary exploration rover (Mars/Lunar Rover simulation). Your rover must navigate a complex simulated extraterrestrial crater-laden terrain autonomously or via RF links, pick up sample canisters, and perform basic soil analyses.",
        tag: "ROBOTICS / MARS ROVER",
        specs: ["Control Mode: Autonomous/RF", "Payload Capacity: 2.5 Kg", "Max Dimensions: 45x45x45 cm"],
        src: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 2,
        title: "MAZE RUNNER (Robot)",
        description: "Program and build a fully autonomous grid-navigation line follower or wall-hugger robot. The system must map an unknown, highly complex grid arena, identify dead-ends, solve obstacles, and find the absolute fastest path out of the maze in a single run.",
        tag: "ROBOTICS / GRID MAP",
        specs: ["Controller: Arduino/ESP32/Pi", "Arena Cells: 6x6 Grid", "Sensing: IR/Ultrasonic Arrays"],
        src: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 3,
        title: "ASTRO DATA ANALYTICS",
        description: "Dve into computational astrophysics, data mining, and machine learning. Use real satellite raw data matrices from ISRO, NASA, and ESA to identify novel extrasolar planets, calculate dark matter density maps, or predict stellar magnetic flares.",
        tag: "COMPETITION / ASTRO DATA",
        specs: ["Language: Python/R", "Datasets: ISRO AstroSat & JWST", "Metrics: Accuracy & Precision"],
        src: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 4,
        title: "SPACE TECH CASE STUDY",
        description: "Pitch highly scientific, commercially viable, and innovative structural engineering solutions to critical space-sector bottlenecks. Topics include deep orbital debris mitigation, active lunar bases, lunar dust filtration, or solar sail propulsion arrays.",
        tag: "ACADEMIC / DESIGN CASE",
        specs: ["Submission: PDF & Slides", "Pitch Deck: Max 12 Slides", "Judging: Tech & Feasibility"],
        src: "https://images.unsplash.com/photo-1543722530-d2c3201371e7?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 5,
        title: "SPACE QUIZ & COSMOMATH",
        description: "Put your astronomical IQ to the ultimate test in this high-intensity quiz tournament. Solve astrophysical formulations, identify stars and deep-space objects, solve relativistic equations, and trace the history of international space missions.",
        tag: "SCHOLASTIC / ASTROPHYSICS",
        specs: ["Round 1: Online Prelims", "Round 2: IIT KGP Finals", "Subject: Astronomy & Relativistics"],
        src: "https://images.unsplash.com/photo-1538370965046-79c0d6907d47?w=600&auto=format&fit=crop&q=80"
    }
];

export default function EventsPage() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isAutoplay, setIsAutoplay] = useState(true);
    const [isHovered, setIsHovered] = useState(false);
    const autoplayTimerRef = useRef<NodeJS.Timeout | null>(null);

    const handleNext = () => {
        setActiveIndex((prev) => (prev + 1) % EVENT_ITEMS.length);
    };

    const handlePrev = () => {
        setActiveIndex((prev) => (prev - 1 + EVENT_ITEMS.length) % EVENT_ITEMS.length);
    };

    const handleCardClick = (index: number) => {
        setActiveIndex(index);
    };

    const toggleAutoplay = () => {
        setIsAutoplay((prev) => !prev);
    };

    // Autoplay Timer setup
    useEffect(() => {
        if (isAutoplay && !isHovered) {
            autoplayTimerRef.current = setInterval(() => {
                handleNext();
            }, 4000);
        } else if (autoplayTimerRef.current) {
            clearInterval(autoplayTimerRef.current);
        }

        return () => {
            if (autoplayTimerRef.current) {
                clearInterval(autoplayTimerRef.current);
            }
        };
    }, [isAutoplay, isHovered]);

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "ArrowLeft") {
                handlePrev();
            } else if (e.key === "ArrowRight") {
                handleNext();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    const getCardStyle = (idx: number) => {
        let diff = idx - activeIndex;
        const half = Math.floor(EVENT_ITEMS.length / 2);
        
        // Normalize diff to be in range [-half, half]
        if (diff > half) diff -= EVENT_ITEMS.length;
        if (diff < -half) diff += EVENT_ITEMS.length;
        
        const absDiff = Math.abs(diff);
        
        // Active Center Card
        if (diff === 0) {
            return {
                transform: 'translateX(0) scale(1) translateZ(0) rotateY(0deg)',
                zIndex: 100,
                opacity: 1,
                pointerEvents: 'auto' as const
            };
        }
        
        // Right Side Cards Stacked
        if (diff > 0 && diff <= 2) {
            const xOffset = diff * 180; // horizontal separation
            const scale = 1 - diff * 0.15; // 0.85, 0.70
            const zOffset = -diff * 150; // depth separation
            const rotation = -diff * 15; // angle rotation
            return {
                transform: `translateX(${xOffset}px) scale(${scale}) translateZ(${zOffset}px) rotateY(${rotation}deg)`,
                zIndex: 100 - diff * 10,
                opacity: 0.65 - (diff - 1) * 0.25, // 0.65, 0.4
                pointerEvents: 'auto' as const
            };
        }
        
        // Left Side Cards Stacked
        if (diff < 0 && diff >= -2) {
            const xOffset = diff * 180; // horizontal separation (negative)
            const scale = 1 - absDiff * 0.15; // 0.85, 0.70
            const zOffset = -absDiff * 150; // depth separation (negative)
            const rotation = -diff * 15; // angle rotation (positive)
            return {
                transform: `translateX(${xOffset}px) scale(${scale}) translateZ(${zOffset}px) rotateY(${rotation}deg)`,
                zIndex: 100 - absDiff * 10,
                opacity: 0.65 - (absDiff - 1) * 0.25, // 0.65, 0.4
                pointerEvents: 'auto' as const
            };
        }
        
        // Hide rest of the cards
        return {
            transform: 'translateX(0) scale(0.5) translateZ(-400px) rotateY(0deg)',
            zIndex: 50,
            opacity: 0,
            pointerEvents: 'none' as const
        };
    };

    const activeItem = EVENT_ITEMS[activeIndex];

    return (
        <div className="events-body">
            <BackgroundVideo />
            <Nav name="events" />

            <div className="events-header">
                <h1 className="events-title">
                    <img 
                        src="https://see.fontimg.com/api/rf5/G33nm/MjNkMjgwZjljZTc1NDcxZjgzNDY2Zjk3ZDljZWNlMTkub3Rm/TlNTQyBFdmVudHM/jumpers-3d-italic.png?r=fs&h=69&w=1250&fg=FFCC00&bg=FFFFFF&tb=1&s=55" 
                        alt="NSSC Events" 
                    />
                </h1>
            </div>
            
            <p className="events-subtitle">IIT Kharagpur Space Technology Competitions</p>

            <div className="events-stage-wrapper">
                {/* Main 3D Container */}
                <div 
                    className="events-container"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    {/* Left Navigation Arrow */}
                    <button className="nav-arrow left" onClick={handlePrev} title="Previous Event">
                        <i className="fa-solid fa-chevron-left"></i>
                    </button>

                    {/* Cards Stack Stage */}
                    <div className="cards-stack">
                        {EVENT_ITEMS.map((item, idx) => {
                            const isActive = idx === activeIndex;
                            return (
                                <div
                                    key={item.id}
                                    className={`gallery-card ${isActive ? "active" : "inactive"}`}
                                    style={getCardStyle(idx)}
                                    onClick={() => handleCardClick(idx)}
                                >
                                    <div className="gallery-card-image-wrapper">
                                        <img src={item.src} alt={item.title} />
                                    </div>
                                    <div className="gallery-card-info">
                                        <span className="gallery-card-tag">{item.tag}</span>
                                        <h3>{item.title}</h3>
                                        <p>{item.description}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Right Navigation Arrow */}
                    <button className="nav-arrow right" onClick={handleNext} title="Next Event">
                        <i className="fa-solid fa-chevron-right"></i>
                    </button>
                </div>

                {/* Autoplay Orbital Switch */}
                <div className="autoplay-controls">
                    <button 
                        className={`autoplay-btn ${isAutoplay ? "active" : ""}`} 
                        onClick={toggleAutoplay}
                        title={isAutoplay ? "Pause Auto Orbit" : "Start Auto Orbit"}
                    >
                        <i className={`fa-solid ${isAutoplay ? "fa-pause" : "fa-play"}`}></i>
                        &nbsp;&nbsp;{isAutoplay ? "Orbit Auto-Active" : "Orbit Paused"}
                    </button>
                </div>

                {/* Details Card Panel */}
                {activeItem && (
                    <div className="detail-panel">
                        <h2>{activeItem.title}</h2>
                        <p>{activeItem.description}</p>
                        <div className="detail-specs">
                            {activeItem.specs.map((spec, sIdx) => (
                                <span key={sIdx} className="spec-item">{spec}</span>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Bottom Padding */}
            <div style={{ height: "100px" }}></div>
        </div>
    );
}
