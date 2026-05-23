import Nav from "../../components/nav";
import BackgroundVideo from "../../components/BackgroundVideo";
import { guestsData } from "@/public/Assets/data";
import Link from "next/link";
import "./guestspage.css";

export default async function GuestDetailsPage({ params }: { params: Promise<{ name: string }> }) {
    const resolvedParams = await params;
    const nameSlug = resolvedParams.name;
    const guest = guestsData.find((g) => g.slug === nameSlug);

    if (!guest) {
        return (
            <div className="details-page-wrapper">
                <BackgroundVideo />
                <Nav />
                <div className="not-found-container">
                    <h1 className="not-found-title">Speaker Not Found</h1>
                    <Link href="/guest-lectures" className="not-found-link">
                        Back to Guest Lectures
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="details-page-wrapper">
            <BackgroundVideo />
            <Nav />

            <div className="details-container">
                {/* Orbital track lines behind nodes */}
                <div className="orbital-track-bg"></div>

                {/* Center Planet Core */}
                <div className="center-core">
                    <div className="core-glow-ring ring-primary"></div>
                    <div className="core-glow-ring ring-secondary"></div>
                    <img src={guest.image} alt={guest.name} className="details-image" />
                </div>

                {/* Radial Nodes */}
                <div className="details-orbit-node node-identity">
                    <span className="details-tag">{guest.tag}</span>
                    <h1 className="details-name">{guest.name}</h1>
                    <h2 className="details-role">{guest.detailRole}</h2>
                </div>

                <div className="details-orbit-node node-bio">
                    <strong className="stats-label">Biography</strong>
                    <p className="details-bio">{guest.bio}</p>
                </div>

                <div className="details-orbit-node node-topic">
                    <strong className="stats-label">Keynote Topic</strong>
                    <span className="stats-value">{guest.stats.topic}</span>
                </div>

                <div className="details-orbit-node node-institution">
                    <strong className="stats-label">Institution</strong>
                    <span className="stats-value">{guest.stats.institution}</span>
                </div>

                <div className="details-orbit-node node-schedule">
                    <strong className="stats-label">Schedule & Location</strong>
                    <span className="stats-value">{guest.stats.dateTime}</span>
                    <span className="stats-value venue-accent">{guest.stats.venue}</span>
                </div>

                <div className="back-btn-container">
                    <Link href="/guest-lectures" className="back-btn">
                        Back to Lectures
                    </Link>
                </div>
            </div>
        </div>
    );
}

