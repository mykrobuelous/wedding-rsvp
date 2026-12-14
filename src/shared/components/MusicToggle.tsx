// 📦 LIBRARIES IMPORT
import { useEffect, useState } from 'react';
import { twMerge } from 'tailwind-merge';
import { Volume2, VolumeX } from 'lucide-react';

/* ===================================================================== */
/*🧩 MUSIC TOGGLE - Small mute/unmute button for the background wedding music*/

// The <audio> element lives in AppLayout, which starts it when the envelope is
// opened. This button only reads and controls it.

interface Props {
    audioRef: React.RefObject<HTMLAudioElement | null>;
    className?: string;
}

const MusicToggle: React.FC<Props> = ({ audioRef, className }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(false);

    // Follow the audio element so the icon matches what is actually playing
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        const sync = () => {
            setIsPlaying(!audio.paused);
            setIsMuted(audio.muted);
        };

        sync();
        audio.addEventListener('play', sync);
        audio.addEventListener('pause', sync);
        audio.addEventListener('volumechange', sync);
        return () => {
            audio.removeEventListener('play', sync);
            audio.removeEventListener('pause', sync);
            audio.removeEventListener('volumechange', sync);
        };
    }, [audioRef]);

    const handleToggle = () => {
        const audio = audioRef.current;
        if (!audio) return;

        if (!isPlaying) {
            // Nothing is playing yet: the click itself starts the music with sound
            audio.muted = false;
            audio.play().catch(() => {});
            return;
        }

        audio.muted = !isMuted;
    };

    const soundOn = isPlaying && !isMuted;
    const Icon = soundOn ? Volume2 : VolumeX;

    return (
        <button
            type="button"
            onClick={handleToggle}
            aria-label={soundOn ? 'Mute music' : 'Play music'}
            aria-pressed={!soundOn}
            className={twMerge(
                'border-gold-light/60 bg-ivory/80 text-brown shadow-cocoa/15 hover:text-cocoa fixed top-4 right-4 z-50 flex size-11 items-center justify-center rounded-full border shadow-lg backdrop-blur-xl transition-colors duration-300',
                className
            )}
        >
            <Icon className="size-5" strokeWidth={1.75} />
        </button>
    );
};

export default MusicToggle;
