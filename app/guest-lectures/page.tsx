import Nav from "../components/nav";
import BackgroundVideo from "../components/BackgroundVideo";
import "./guest-lectures.css";
import Link from "next/link";
import { guestsData } from "@/public/Assets/data";

export default function GuestLecturesPage() {
    return (
        <div>
            <BackgroundVideo />
            <Nav name="guest-lectures" />

            <div className="title">
                <img src="https://see.fontimg.com/api/rf5/G33nm/MjNkMjgwZjljZTc1NDcxZjgzNDY2Zjk3ZDljZWNlMTkub3Rm/R3Vlc3QtTGVjdHVyZXMg/jumpers-3d-italic.png?r=fs&h=69&w=1250&fg=FF0A7A&bg=FFFFFF&tb=1&s=55" alt="Guest Lectures" />
            </div>

            <div className="cardcontainer">
                {guestsData.map((lecture, index) => (
                    <div className="card" key={index}>
                        <img src={lecture.image} alt={lecture.name} />
                        <div className="data">
                            <h2>{lecture.name}</h2>
                            <h3>{lecture.role}</h3>
                            <p>{lecture.bio}</p>
                            <Link href={`/guest-lectures/${lecture.slug}`} className="btn-details">DETAILS</Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}