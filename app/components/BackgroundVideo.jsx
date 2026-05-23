"use client";

import { useRef, useEffect } from "react";

export default function BackgroundVideo() {
    const videoRef = useRef(null);

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.playbackRate = 0.25;
        }
    }, []);

    return (
        <video 
            id="bg-video" 
            ref={videoRef}
            src="/Assets/15143532_1920_1080_30fps.mp4" 
            autoPlay 
            loop 
            muted 
            style={{
                position: 'fixed',
                top: '50%',
                left: '50%',
                minWidth: '100%',
                minHeight: '100%',
                transform: 'translate(-50%, -50%)',
                zIndex: -1,
                filter: 'saturate(150%) brightness(30%)',
                objectPosition: 'center',
                objectFit: 'cover'
            }}
        />
    );
}
