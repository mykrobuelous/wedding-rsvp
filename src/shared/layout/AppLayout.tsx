// 📦 LIBRARIES IMPORT
import { useRef, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { twMerge } from 'tailwind-merge';

// 🧩 COMPONENTS IMPORT
import Dock from '../components/Dock';
import EnvelopeIntro from '../components/EnvelopeIntro';
import MusicToggle from '../components/MusicToggle';
import DetailsPage from '../../pages/DetailsPage';
import EventPage from '../../pages/EventPage';
import ThemePage from '../../pages/ThemePage';
import RSVPPage from '../../pages/RSVPPage';

// 🎵 AUDIO IMPORT
import WeddingMusic from '../assets/wedding-music.mp3';

/* ===================================================================== */
/*🧩 APP LAYOUT - Where the routes live*/

interface Props {
    className?: string;
}

const AppLayout: React.FC<Props> = ({ className }) => {
    // One audio element for the whole site, so the music keeps playing across pages
    const audioRef = useRef<HTMLAudioElement>(null);
    const [showEnvelope, setShowEnvelope] = useState(true);

    const playMusic = () => {
        audioRef.current?.play().catch(() => {});
    };

    return (
        <BrowserRouter>
            <div className={twMerge('bg-background min-h-screen w-full', className)}>
                {/* Each page reserves its own bottom space for the fixed Dock */}
                <main className="min-h-screen w-full">
                    <Routes>
                        <Route path="/" element={<EventPage />} />
                        <Route path="/details" element={<DetailsPage />} />
                        <Route path="/theme" element={<ThemePage />} />
                        <Route path="/rsvp" element={<RSVPPage />} />

                        {/* FALLBACK ROUTE */}
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </main>

                <Dock />
                <MusicToggle audioRef={audioRef} />

                <audio ref={audioRef} src={WeddingMusic} loop preload="auto" />

                {/* Covers everything until the guest opens it */}
                {showEnvelope && (
                    <EnvelopeIntro onOpen={playMusic} onDone={() => setShowEnvelope(false)} />
                )}
            </div>
        </BrowserRouter>
    );
};

export default AppLayout;
