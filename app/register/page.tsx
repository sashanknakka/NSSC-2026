"use client";

import { useState } from "react";
import Nav from "../components/nav";
import BackgroundVideo from "../components/BackgroundVideo";
import Link from "next/link";
import "./register.css";

export default function RegisterPage() {
    // Active Tab state ('register' or 'login')
    const [activeTab, setActiveTab] = useState<"register" | "login">("register");

    // Registration Form fields state
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        password: "",
        gender: "",
        college: "",
        branch: "",
        yearOfStudy: "",
        city: "",
        state: ""
    });

    // Login Form fields state
    const [loginData, setLoginData] = useState({
        email: "",
        password: ""
    });

    // Errors state
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [loginErrors, setLoginErrors] = useState<Record<string, string>>({});
    
    // Success state
    const [isRegistered, setIsRegistered] = useState(false);
    const [isLoggedInSimulated, setIsLoggedInSimulated] = useState(false);
    const [nsscId, setNsscId] = useState("");
    const [registrationDate, setRegistrationDate] = useState("");

    // Indian States List
    const statesList = [
        "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", 
        "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", 
        "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", 
        "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", 
        "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
        "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", 
        "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
    ];

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        
        // Clear error when user types
        if (errors[name]) {
            setErrors(prev => {
                const updated = { ...prev };
                delete updated[name];
                return updated;
            });
        }
    };

    const handleLoginChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setLoginData(prev => ({ ...prev, [name]: value }));
        
        // Clear error when user types
        if (loginErrors[name]) {
            setLoginErrors(prev => {
                const updated = { ...prev };
                delete updated[name];
                return updated;
            });
        }
    };

    const validateForm = () => {
        const tempErrors: Record<string, string> = {};
        
        // Full Name
        if (!formData.fullName.trim()) {
            tempErrors.fullName = "Full Name is required";
        } else if (formData.fullName.trim().length < 3) {
            tempErrors.fullName = "Name must be at least 3 characters long";
        }

        // Email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email.trim()) {
            tempErrors.email = "Email address is required";
        } else if (!emailRegex.test(formData.email)) {
            tempErrors.email = "Enter a valid email address";
        }

        // Phone
        const phoneRegex = /^[6-9]\d{9}$/;
        if (!formData.phone.trim()) {
            tempErrors.phone = "Phone number is required";
        } else if (!phoneRegex.test(formData.phone)) {
            tempErrors.phone = "Enter a valid 10-digit Indian phone number";
        }

        // Password
        if (!formData.password) {
            tempErrors.password = "Password is required";
        } else if (formData.password.length < 6) {
            tempErrors.password = "Password must be at least 6 characters long";
        }

        // Gender
        if (!formData.gender) {
            tempErrors.gender = "Gender is required";
        }

        // College
        if (!formData.college.trim()) {
            tempErrors.college = "College Name is required";
        }

        // Branch
        if (!formData.branch.trim()) {
            tempErrors.branch = "Department/Branch is required";
        }

        // Year of Study
        if (!formData.yearOfStudy) {
            tempErrors.yearOfStudy = "Year of Study is required";
        }

        // City
        if (!formData.city.trim()) {
            tempErrors.city = "City is required";
        }

        // State
        if (!formData.state) {
            tempErrors.state = "State is required";
        }

        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const validateLoginForm = () => {
        const tempErrors: Record<string, string> = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        // Email
        if (!loginData.email.trim()) {
            tempErrors.email = "Email address is required";
        } else if (!emailRegex.test(loginData.email)) {
            tempErrors.email = "Enter a valid email address";
        }

        // Password
        if (!loginData.password) {
            tempErrors.password = "Password is required";
        } else if (loginData.password.length < 6) {
            tempErrors.password = "Password must be at least 6 characters long";
        }

        setLoginErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (validateForm()) {
            // Generate a random 4-digit number for NSSC ID
            const randomNum = Math.floor(1000 + Math.random() * 9000);
            const generatedId = `NSSC-26-${randomNum}`;
            
            // Format today's date
            const dateOptions: Intl.DateTimeFormatOptions = { 
                year: 'numeric', 
                month: 'short', 
                day: 'numeric', 
                hour: '2-digit', 
                minute: '2-digit' 
            };
            const formattedDate = new Date().toLocaleDateString("en-US", dateOptions);
            
            setNsscId(generatedId);
            setRegistrationDate(formattedDate);
            setIsRegistered(true);
            setIsLoggedInSimulated(false);
            
            // Scroll to top of form
            window.scrollTo({ top: 100, behavior: "smooth" });
        }
    };

    const handleLoginSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (validateLoginForm()) {
            // Simulate successful login. Derive details from their login info.
            const randomNum = Math.floor(1000 + Math.random() * 9000);
            const generatedId = `NSSC-26-${randomNum}`;
            
            // Format login date
            const dateOptions: Intl.DateTimeFormatOptions = { 
                year: 'numeric', 
                month: 'short', 
                day: 'numeric', 
                hour: '2-digit', 
                minute: '2-digit' 
            };
            const formattedDate = new Date().toLocaleDateString("en-US", dateOptions);
            
            // Derive a name from email address
            const derivedName = loginData.email
                .split("@")[0]
                .replace(/[._-]/g, " ")
                .replace(/\b\w/g, c => c.toUpperCase());

            setFormData({
                fullName: derivedName,
                email: loginData.email,
                phone: "9876543210",
                password: "",
                gender: "Male",
                college: "Indian Institute of Technology, Kharagpur",
                branch: "Aerospace Sciences",
                yearOfStudy: "3rd Year",
                city: "Kharagpur",
                state: "West Bengal"
            });
            
            setNsscId(generatedId);
            setRegistrationDate(formattedDate);
            setIsRegistered(true);
            setIsLoggedInSimulated(true);
            
            // Scroll to top of ticket
            window.scrollTo({ top: 100, behavior: "smooth" });
        }
    };

    const handlePrint = () => {
        window.print();
    };

    return (
        <div style={{ position: "relative", minHeight: "100vh", overflowX: "hidden" }}>
            <BackgroundVideo />
            <Nav name="register" />

            <div className="register-wrapper">
                <div className="register-container">
                    {!isRegistered ? (
                        <>
                            <div className="register-title-container">
                                <h1>NSSC Portal</h1>
                                <p>Begin your celestial journey. Enter the NSSC 2026 Space Frontier.</p>
                            </div>

                            {/* Custom Tab Toggles */}
                            <div className="auth-toggle">
                                <button 
                                    type="button" 
                                    className={`toggle-btn ${activeTab === 'register' ? 'active' : ''}`}
                                    onClick={() => {
                                        setActiveTab('register');
                                        setErrors({});
                                    }}
                                >
                                    Register
                                </button>
                                <button 
                                    type="button" 
                                    className={`toggle-btn ${activeTab === 'login' ? 'active' : ''}`}
                                    onClick={() => {
                                        setActiveTab('login');
                                        setLoginErrors({});
                                    }}
                                >
                                    Login
                                </button>
                            </div>

                            {activeTab === 'register' ? (
                                /* REGISTRATION FORM */
                                <form onSubmit={handleSubmit} noValidate>
                                    <div className="form-grid">
                                        {/* Full Name */}
                                        <div className={`form-group ${errors.fullName ? "has-error" : ""}`}>
                                            <label htmlFor="fullName">Full Name</label>
                                            <input
                                                type="text"
                                                id="fullName"
                                                name="fullName"
                                                placeholder="Enter your full name"
                                                value={formData.fullName}
                                                onChange={handleChange}
                                            />
                                            {errors.fullName && <span className="error-msg">{errors.fullName}</span>}
                                        </div>

                                        {/* Email */}
                                        <div className={`form-group ${errors.email ? "has-error" : ""}`}>
                                            <label htmlFor="email">Email Address</label>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                placeholder="astronaut@space.com"
                                                value={formData.email}
                                                onChange={handleChange}
                                            />
                                            {errors.email && <span className="error-msg">{errors.email}</span>}
                                        </div>

                                        {/* Phone Number */}
                                        <div className={`form-group ${errors.phone ? "has-error" : ""}`}>
                                            <label htmlFor="phone">Phone Number</label>
                                            <input
                                                type="tel"
                                                id="phone"
                                                name="phone"
                                                placeholder="10-digit mobile number"
                                                value={formData.phone}
                                                onChange={handleChange}
                                            />
                                            {errors.phone && <span className="error-msg">{errors.phone}</span>}
                                        </div>

                                        {/* Password */}
                                        <div className={`form-group ${errors.password ? "has-error" : ""}`}>
                                            <label htmlFor="password">Create Password</label>
                                            <input
                                                type="password"
                                                id="password"
                                                name="password"
                                                placeholder="Min. 6 characters"
                                                value={formData.password}
                                                onChange={handleChange}
                                            />
                                            {errors.password && <span className="error-msg">{errors.password}</span>}
                                        </div>

                                        {/* Gender */}
                                        <div className={`form-group ${errors.gender ? "has-error" : ""}`}>
                                            <label htmlFor="gender">Gender</label>
                                            <select
                                                id="gender"
                                                name="gender"
                                                value={formData.gender}
                                                onChange={handleChange}
                                            >
                                                <option value="">Select Gender</option>
                                                <option value="Male">Male</option>
                                                <option value="Female">Female</option>
                                                <option value="Non-Binary">Non-Binary</option>
                                                <option value="Prefer not to say">Prefer not to say</option>
                                            </select>
                                            {errors.gender && <span className="error-msg">{errors.gender}</span>}
                                        </div>

                                        {/* Year of Study */}
                                        <div className={`form-group ${errors.yearOfStudy ? "has-error" : ""}`}>
                                            <label htmlFor="yearOfStudy">Year of Study</label>
                                            <select
                                                id="yearOfStudy"
                                                name="yearOfStudy"
                                                value={formData.yearOfStudy}
                                                onChange={handleChange}
                                            >
                                                <option value="">Select Year</option>
                                                <option value="1st Year">1st Year Undergraduate</option>
                                                <option value="2nd Year">2nd Year Undergraduate</option>
                                                <option value="3rd Year">3rd Year Undergraduate</option>
                                                <option value="4th Year">4th Year Undergraduate</option>
                                                <option value="5th Year / Dual">5th Year / Dual Degree</option>
                                                <option value="Post Graduate">Post Graduate / PhD</option>
                                                <option value="Other">Other</option>
                                            </select>
                                            {errors.yearOfStudy && <span className="error-msg">{errors.yearOfStudy}</span>}
                                        </div>

                                        {/* College Name */}
                                        <div className={`form-group form-group-full ${errors.college ? "has-error" : ""}`}>
                                            <label htmlFor="college">College/Institution Name</label>
                                            <input
                                                type="text"
                                                id="college"
                                                name="college"
                                                placeholder="Enter your official college name"
                                                value={formData.college}
                                                onChange={handleChange}
                                            />
                                            {errors.college && <span className="error-msg">{errors.college}</span>}
                                        </div>

                                        {/* Department/Branch */}
                                        <div className={`form-group ${errors.branch ? "has-error" : ""}`}>
                                            <label htmlFor="branch">Department/Branch</label>
                                            <input
                                                type="text"
                                                id="branch"
                                                name="branch"
                                                placeholder="e.g. Aerospace Engineering"
                                                value={formData.branch}
                                                onChange={handleChange}
                                            />
                                            {errors.branch && <span className="error-msg">{errors.branch}</span>}
                                        </div>

                                        {/* City */}
                                        <div className={`form-group ${errors.city ? "has-error" : ""}`}>
                                            <label htmlFor="city">City</label>
                                            <input
                                                type="text"
                                                id="city"
                                                name="city"
                                                placeholder="Enter city"
                                                value={formData.city}
                                                onChange={handleChange}
                                            />
                                            {errors.city && <span className="error-msg">{errors.city}</span>}
                                        </div>

                                        {/* State */}
                                        <div className={`form-group form-group-full ${errors.state ? "has-error" : ""}`}>
                                            <label htmlFor="state">State</label>
                                            <select
                                                id="state"
                                                name="state"
                                                value={formData.state}
                                                onChange={handleChange}
                                            >
                                                <option value="">Select State</option>
                                                {statesList.map((state, idx) => (
                                                    <option key={idx} value={state}>{state}</option>
                                                ))}
                                            </select>
                                            {errors.state && <span className="error-msg">{errors.state}</span>}
                                        </div>
                                    </div>

                                    <div className="submit-btn-container">
                                        <button type="submit" className="register-btn">
                                            Submit Registration
                                        </button>
                                    </div>
                                </form>
                            ) : (
                                /* LOGIN FORM */
                                <form onSubmit={handleLoginSubmit} noValidate>
                                    <div className="form-grid" style={{ gridTemplateColumns: "1fr" }}>
                                        {/* Login Email */}
                                        <div className={`form-group ${loginErrors.email ? "has-error" : ""}`}>
                                            <label htmlFor="login-email">Email Address</label>
                                            <input
                                                type="email"
                                                id="login-email"
                                                name="email"
                                                placeholder="Enter your registered email"
                                                value={loginData.email}
                                                onChange={handleLoginChange}
                                            />
                                            {loginErrors.email && <span className="error-msg">{loginErrors.email}</span>}
                                        </div>

                                        {/* Login Password */}
                                        <div className={`form-group ${loginErrors.password ? "has-error" : ""}`}>
                                            <label htmlFor="login-password">Password</label>
                                            <input
                                                type="password"
                                                id="login-password"
                                                name="password"
                                                placeholder="Enter password (Min. 6 chars)"
                                                value={loginData.password}
                                                onChange={handleLoginChange}
                                            />
                                            {loginErrors.password && <span className="error-msg">{loginErrors.password}</span>}
                                        </div>
                                    </div>

                                    <div className="submit-btn-container">
                                        <button type="submit" className="register-btn">
                                            Login to NSSC
                                        </button>
                                    </div>
                                </form>
                            )}
                        </>
                    ) : (
                        <div className="ticket-wrapper">
                            <div className="register-title-container">
                                <h1 style={{ color: "var(--primary)" }}>
                                    {isLoggedInSimulated ? "Welcome Back Astronaut!" : "Boarding Pass Confirmed!"}
                                </h1>
                                <p>
                                    {isLoggedInSimulated 
                                        ? "Your orbital session is authenticated. Here is your official boarding card." 
                                        : "Welcome aboard, Astronaut. Your space journey coordinates have been finalized."}
                                </p>
                            </div>

                            <div className="ticket" id="nssc-boarding-pass">
                                <div className="ticket-header">
                                    <span className="ticket-logo">NSSC 2026</span>
                                    <div>
                                        <span className="ticket-badge">Official Boarding Pass</span>
                                    </div>
                                </div>

                                <div className="ticket-body">
                                    <div className="ticket-id-container">
                                        <div className="ticket-id-label">NSSC unique ID</div>
                                        <div className="ticket-id-val">{nsscId}</div>
                                    </div>

                                    <div className="ticket-detail-row">
                                        <div className="ticket-detail-item">
                                            <span className="ticket-detail-label">Astronaut Name</span>
                                            <span className="ticket-detail-val">{formData.fullName}</span>
                                        </div>
                                        <div className="ticket-detail-item">
                                            <span className="ticket-detail-label">Email ID</span>
                                            <span className="ticket-detail-val">{formData.email}</span>
                                        </div>
                                    </div>

                                    <div className="ticket-detail-row">
                                        <div className="ticket-detail-item">
                                            <span className="ticket-detail-label">Phone</span>
                                            <span className="ticket-detail-val">{formData.phone}</span>
                                        </div>
                                        <div className="ticket-detail-item">
                                            <span className="ticket-detail-label">Year of Study</span>
                                            <span className="ticket-detail-val">{formData.yearOfStudy}</span>
                                        </div>
                                    </div>

                                    <div className="ticket-detail-row full">
                                        <div className="ticket-detail-item">
                                            <span className="ticket-detail-label">College/Institution</span>
                                            <span className="ticket-detail-val">{formData.college}</span>
                                        </div>
                                    </div>

                                    <div className="ticket-detail-row">
                                        <div className="ticket-detail-item">
                                            <span className="ticket-detail-label">Launch Location</span>
                                            <span className="ticket-detail-val">{formData.city}, {formData.state}</span>
                                        </div>
                                        <div className="ticket-detail-item">
                                            <span className="ticket-detail-label">Session Confirmed Date</span>
                                            <span className="ticket-detail-val">{registrationDate}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="ticket-footer">
                                    IIT KHARAGPUR | LUNAR FRONTIER AND BEYOND
                                </div>
                            </div>

                            <div className="ticket-actions">
                                <button className="ticket-btn ticket-btn-primary" onClick={handlePrint}>
                                    Print Pass / Download
                                </button>
                                <button 
                                    className="ticket-btn ticket-btn-secondary" 
                                    onClick={() => {
                                        setIsRegistered(false);
                                        setIsLoggedInSimulated(false);
                                        setLoginData({ email: "", password: "" });
                                        setFormData({
                                            fullName: "", email: "", phone: "", password: "",
                                            gender: "", college: "", branch: "", yearOfStudy: "",
                                            city: "", state: ""
                                        });
                                    }}
                                >
                                    Log Out / Reset
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
