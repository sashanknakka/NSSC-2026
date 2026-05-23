"use client";

import "./schedule.css";
import Nav from "../components/nav";
import BackgroundVideo from "../components/BackgroundVideo";
import { useState } from "react";

export default function SchedulePage() {
    const [activeDay, setActiveDay] = useState("Day-0");
    const toggleActiveDay = (day: string) => {
        setActiveDay(day);
    };

    return (
        <div style={{ position: "relative", minHeight: "100vh", overflowX: "hidden" }}>
            <BackgroundVideo />
            <Nav name="schedule" />

            <div className="schedule-header">
                <h1 className="schedule-title">
                    <img 
                        src="https://see.fontimg.com/api/rf5/G33nm/MjNkMjgwZjljZTc1NDcxZjgzNDY2Zjk3ZDljZWNlMTkub3Rm/U2NoZWR1bGU/jumpers-3d-italic.png?r=fs&h=69&w=1250&fg=FF00AA&bg=FFFFFF&tb=1&s=55" 
                        alt="Event Schedule" 
                    />
                </h1>
            </div>

            <div className="sc-btn">
                <button className={activeDay === "Day-0" ? "active" : ""} onClick={() => toggleActiveDay("Day-0")}>Day 0</button>
                <button className={activeDay === "Day-1" ? "active" : ""} onClick={() => toggleActiveDay("Day-1")}>Day 1</button>
                <button className={activeDay === "Day-2" ? "active" : ""} onClick={() => toggleActiveDay("Day-2")}>Day 2</button>  
            </div>

            <div className="schedule-container">
                {/* DAY 0 PANEL */}
                <div className={`schedule-bg0 ${activeDay === "Day-0" ? "active" : ""}`}>
                    <div className="day-card">
                        <div className="sring-1"></div>
                        <div className="sring-2"></div>
                        <div className="sring-3"></div>
                        
                        <div className="day">DAY 0</div>
                    </div>
                    
                    <div className="orbit orbit-1">
                        <div className="event-node-wrapper">
                            <div className="event-node event-1">
                                <h3>14:00 - 17:00</h3>
                                <h2>Opening cermony</h2>
                            </div>
                        </div>
                    </div>
                    <div className="orbit orbit-2">
                        <div className="event-node-wrapper">
                            <div className="event-node event-2">
                                <h3>20:30 - 22:00</h3>
                                <h2>star Gazing </h2>
                            </div>
                        </div>
                    </div>
                    <div className="orbit orbit-3">
                        <div className="event-node-wrapper">
                            <div className="event-node event-3">
                                <h3>19:30 - 21:00</h3>
                                <h2>KCSTC Tour</h2>
                            </div>
                        </div>
                    </div>
                </div>

                {/* DAY 1 PANEL */}
                <div className={`schedule-bg1 ${activeDay === "Day-1" ? "active" : ""}`}>
                    <div className="day-card">
                        <div className="sring-1"></div>
                        <div className="sring-2"></div>
                        <div className="sring-3"></div>
                        <div className="sring-4"></div>
                        <div className="day">DAY 1</div>
                    </div>

                    <div className="orbit orbit-1">
                        <div className="event-node-wrapper">
                            <div className="event-node event-1">
                                <h3>09:00 - 12:30</h3>
                                <h2>Space Robotics Challenge</h2>
                            </div>
                        </div>
                    </div>
                    <div className="orbit orbit-2">
                        <div className="event-node-wrapper">
                            <div className="event-node event-2">
                                <h3>14:00 - 15:30</h3>
                                <h2>Guest Lecture: Exo-Planets</h2>
                            </div>
                        </div>
                    </div>
                    <div className="orbit orbit-3">
                        <div className="event-node-wrapper">
                            <div className="event-node event-3">
                                <h3>16:00 - 18:30</h3>
                                <h2>Case Study Contest</h2>
                            </div>
                        </div>
                    </div>
                    <div className="orbit orbit-4">
                        <div className="event-node-wrapper">
                            <div className="event-node event-4">
                                <h3>20:00 - 22:30</h3>
                                <h2>Stargazing & Astronomy Night</h2>
                            </div>
                        </div>
                    </div>
                </div>

                {/* DAY 2 PANEL */}
                <div className={`schedule-bg2 ${activeDay === "Day-2" ? "active" : ""}`}>
                    <div className="day-card">
                        <div className="sring-1"></div>
                        <div className="sring-2"></div>
                        <div className="sring-3"></div>
                        <div className="sring-4"></div>
                        <div className="day">DAY 2</div>
                    </div>

                    <div className="orbit orbit-1">
                        <div className="event-node-wrapper">
                            <div className="event-node event-1">
                                <h3>09:00 - 12:30</h3>
                                <h2>Hoverpod Propulsive Battle</h2>
                            </div>
                        </div>
                    </div>
                    <div className="orbit orbit-2">
                        <div className="event-node-wrapper">
                            <div className="event-node event-2">
                                <h3>14:00 - 15:30</h3>
                                <h2>Mars Colonization Panel</h2>
                            </div>
                        </div>
                    </div>
                    <div className="orbit orbit-3">
                        <div className="event-node-wrapper">
                            <div className="event-node event-3">
                                <h3>16:30 - 19:30</h3>
                                <h2>Valedictory & Prize Giving</h2>
                            </div>
                        </div>
                    </div>
                    <div className="orbit orbit-4">
                        <div className="event-node-wrapper">
                            <div className="event-node event-4">
                                <h3>20:00 - 22:00</h3>
                                <h2>Farewell Cosmic Dinner</h2>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Bottom Padding */}
            <div style={{ height: "100px" }}></div>
        </div>
    );
}