"use client";

import { useState } from "react";
import Nav from "../components/nav";
import BackgroundVideo from "../components/BackgroundVideo";
import "./contact.css";

export default function ContactPage() {
    const [formData, setFormData] = useState({ name: '', number: '', email: '', message: '' });
    const [errors, setErrors] = useState({ name: false, number: false, email: false, message: false });
    const [focusedFields, setFocusedFields] = useState({ name: false, number: false, email: false, message: false });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Hide error immediately when user types (from contact.js logic)
        if (value.trim() !== '') {
            setErrors(prev => ({ ...prev, [name]: false }));
        }
    };

    const handleFocus = (field: string) => {
        setFocusedFields(prev => ({ ...prev, [field]: true }));
    };

    const handleBlur = (field: string) => {
        setFocusedFields(prev => ({ ...prev, [field]: false }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Validate all inputs (simulating the querySelectorAll loop in contact.js)
        const newErrors = {
            name: formData.name.trim() === '',
            number: formData.number.trim() === '',
            email: formData.email.trim() === '',
            message: formData.message.trim() === ''
        };

        setErrors(newErrors);

        const hasError = Object.values(newErrors).some(error => error);

        if (!hasError) {
            // Form is valid! Start the submission sequence
            setIsSubmitting(true);
            
            // Wait 1.5 seconds to simulate a network request
            setTimeout(() => {
                setIsSuccess(true);

                // Wait exactly 3 seconds, then reset everything back to normal!
                setTimeout(() => {
                    setFormData({ name: '', number: '', email: '', message: '' });
                    setIsSubmitting(false);
                    setIsSuccess(false);
                }, 3000);
            }, 1500);
        }
    };

    return (
        <div style={{ position: 'relative', minHeight: '100vh', overflow: 'hidden' }}>
            <BackgroundVideo />
            
            <Nav name="contact"/>

            <main className="contact-container">
                <div className="contact-main">
                    <h2>Contact Information</h2>
                    <hr />
                    <p>Please find our contact details below. We are available during standard business hours to assist you with your inquiries.</p>
                    <div className="contact-info">
                        <p>
                            <span className="material-icons contact-icon">location_on</span> 
                            <a href="https://www.google.com/maps/place//@22.319974,87.3108682,17z/data=!3m1!4b1?entry=ttu&g_ep=EgoyMDI2MDUxMi4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer">Kalpana Chawla Space Technology Cell, IIT Kharagpur</a>
                        </p>
                        <p>
                            <span className="material-icons contact-icon">phone</span> 
                            <a href="tel:+918688657778">+91 8688657778</a>
                        </p>
                        <p>
                            <span className="material-icons contact-icon">language</span> 
                            <a href="https://www.spats.co.in/" target="_blank" rel="noopener noreferrer">spats.co.in</a>
                        </p>
                        <p>
                            <span className="material-icons contact-icon">mail</span> 
                            <a href="mailto:spats.iitkgp@gmail.com">spats.iitkgp@gmail.com</a>
                        </p>
                    </div>
                    <hr />
                    <div className="contact-social-links">
                        <h3>Our Social Links:</h3>
                        <ul className="social-list">
                            <li><a href="https://www.instagram.com/spats.nssc.iitkgp/" target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-instagram"></i></a></li>
                            <li><a href="https://www.linkedin.com/company/nssc-iitkgp/" target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-linkedin-in"></i></a></li>
                            <li><a href="https://www.facebook.com/nssc.iit" target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-facebook-f"></i></a></li>
                        </ul>
                    </div>
                </div>

                <div className="contact-us">
                    <h2>Contact Us</h2>
                    <hr />
                    {!isSuccess ? (
                        <form onSubmit={handleSubmit} noValidate>
                            <div className={`input one ${focusedFields.name || formData.name ? 'active-label' : ''}`}>
                                <input 
                                    type="text" 
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    onFocus={() => handleFocus('name')}
                                    onBlur={() => handleBlur('name')}
                                    style={{ borderColor: errors.name ? 'red' : '' }}
                                    required
                                />
                                <label htmlFor="name">Name</label>
                                {errors.name && <p className="error" style={{display: 'block'}}>Please enter your name</p>}
                            </div>
                            <div className={`input two ${focusedFields.number || formData.number ? 'active-label' : ''}`}>
                                <input 
                                    type="tel" 
                                    name="number"
                                    value={formData.number}
                                    onChange={handleChange}
                                    onFocus={() => handleFocus('number')}
                                    onBlur={() => handleBlur('number')}
                                    style={{ borderColor: errors.number ? 'red' : '' }}
                                    required
                                />
                                <label htmlFor="number">Number</label>
                                {errors.number && <p className="error" style={{display: 'block'}}>Please enter your number</p>}
                            </div>
                            <div className={`input three ${focusedFields.email || formData.email ? 'active-label' : ''}`}>
                                <input 
                                    type="email" 
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    onFocus={() => handleFocus('email')}
                                    onBlur={() => handleBlur('email')}
                                    style={{ borderColor: errors.email ? 'red' : '' }}
                                    required
                                />
                                <label htmlFor="email">Email</label>
                                {errors.email && <p className="error" style={{display: 'block'}}>Please enter your email</p>}
                            </div>
                            <div className={`input four ${focusedFields.message || formData.message ? 'active-label' : ''}`}>
                                <textarea 
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    onFocus={() => handleFocus('message')}
                                    onBlur={() => handleBlur('message')}
                                    style={{ borderColor: errors.message ? 'red' : '' }}
                                ></textarea>
                                <label htmlFor="message">Your Message</label>
                                {errors.message && <p className="error" style={{display: 'block'}}>Please enter your message</p>}
                            </div>
                            <button type="submit" className="contact-btn" disabled={isSubmitting} style={{
                                pointerEvents: isSubmitting ? 'none' : 'auto',
                                opacity: isSubmitting ? 0.7 : 1
                            }}>
                                {isSubmitting ? 'Submitting...' : 'Submit'}
                            </button>
                        </form>
                    ) : (
                        <div id="success-message" style={{ textAlign: 'center', color: '#00ffc3', marginTop: '50px' }}>
                            <span className="material-icons" style={{ fontSize: '60px' }}>check_circle</span>
                            <h3>Your message has been successfully submitted!</h3>
                            <p style={{ color: 'white', marginTop: '10px' }}>We will get back to you shortly.</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
