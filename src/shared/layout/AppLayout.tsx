// 📦 LIBRARIES IMPORT
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { twMerge } from 'tailwind-merge';

// 🧩 COMPONENTS IMPORT
import Dock from '../components/Dock';
import DetailsPage from '../../pages/DetailsPage';
import EventPage from '../../pages/EventPage';
import ThemePage from '../../pages/ThemePage';
import RSVPPage from '../../pages/RSVPPage';

/* ===================================================================== */
/*🧩 APP LAYOUT - Where the routes live*/

interface Props {
    className?: string;
}

const AppLayout: React.FC<Props> = ({ className }) => {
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
            </div>
        </BrowserRouter>
    );
};

export default AppLayout;
