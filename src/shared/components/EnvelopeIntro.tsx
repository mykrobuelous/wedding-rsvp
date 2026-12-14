// 📦 LIBRARIES IMPORT
import { useEffect, useState } from 'react';
import { twMerge } from 'tailwind-merge';

/* ===================================================================== */
/*🧩 ENVELOPE INTRO - Sealed envelope shown first; opening it starts the music*/

// The tap that opens the envelope counts as a user gesture, so the browser
// lets the music play with sound. The site renders underneath and is revealed
// when the overlay fades out.

// closed → flap (flap swings open) → letter (card slides out) → leaving (overlay fades)
type Phase = 'closed' | 'flap' | 'letter' | 'leaving';

const FLAP_MS = 600;
const LETTER_MS = 900;
const FADE_MS = 700;

interface Props {
    /** Called on the opening tap, inside the gesture, so audio can start. */
    onOpen: () => void;
    /** Called once the overlay has faded out and can be removed. */
    onDone: () => void;
    className?: string;
}

const EnvelopeIntro: React.FC<Props> = ({ onOpen, onDone, className }) => {
    const [phase, setPhase] = useState<Phase>('closed');

    // Keep the page underneath from scrolling while the envelope is shown
    useEffect(() => {
        const previous = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = previous;
        };
    }, []);

    const handleOpen = () => {
        if (phase !== 'closed') return;
        onOpen();
        setPhase('flap');
        setTimeout(() => setPhase('letter'), FLAP_MS);
        setTimeout(() => setPhase('leaving'), FLAP_MS + LETTER_MS + 400);
        setTimeout(onDone, FLAP_MS + LETTER_MS + 400 + FADE_MS);
    };

    const isOpen = phase !== 'closed';
    const letterOut = phase === 'letter' || phase === 'leaving';

    return (
        <div
            className={twMerge(
                'bg-ivory text-brown fixed inset-0 z-60 flex flex-col items-center justify-center gap-10 px-6 transition-opacity duration-700',
                phase === 'leaving' && 'pointer-events-none opacity-0',
                className
            )}
        >
            {/* 🧩 HEADING */}
            <div
                className={twMerge(
                    'text-center transition-opacity duration-500',
                    letterOut && 'opacity-0'
                )}
            >
                <p className="text-xs tracking-[0.4em] uppercase md:text-sm">You Are Invited</p>
                <p className="text-cocoa mt-4 font-serif text-3xl md:text-4xl">
                    Myko <span className="text-gold italic">&amp;</span> Grace
                </p>
            </div>

            {/* 🧩 ENVELOPE */}
            <button
                type="button"
                onClick={handleOpen}
                disabled={isOpen}
                aria-label="Open the invitation"
                className="relative aspect-3/2 w-[min(86vw,26rem)] cursor-pointer perspective-distant disabled:cursor-default"
            >
                {/* Back of the envelope */}
                <span className="bg-gold-light shadow-cocoa/20 absolute inset-0 rounded-sm shadow-xl" />

                {/* Letter: tucked inside, slides up once the flap is open */}
                <span
                    className={twMerge(
                        'bg-ivory border-gold-light/70 absolute inset-x-4 top-3 bottom-3 z-10 flex flex-col items-center justify-center rounded-sm border transition-transform duration-900 ease-out',
                        letterOut && '-translate-y-[55%]'
                    )}
                >
                    <span className="text-[10px] tracking-[0.35em] uppercase md:text-xs">
                        The Wedding Of
                    </span>
                    <span className="text-cocoa mt-2 font-serif text-2xl italic md:text-3xl">
                        Myko &amp; Grace
                    </span>
                    <span className="mt-3 flex items-center gap-3">
                        <span className="bg-gold-light h-px w-10" />
                        <span className="bg-gold-light size-1.5 rotate-45" />
                        <span className="bg-gold-light h-px w-10" />
                    </span>
                </span>

                {/* Front pocket: covers the bottom of the letter */}
                <span className="drop-shadow-cocoa/20 absolute inset-0 z-20 drop-shadow-sm">
                    <span className="bg-butter absolute inset-0 rounded-sm [clip-path:polygon(0_0,50%_52%,100%_0,100%_100%,0_100%)]" />
                </span>

                {/* Flap: swings up and back; drops behind the letter once open */}
                <span
                    className={twMerge(
                        'drop-shadow-cocoa/25 absolute inset-x-0 top-0 h-[58%] origin-top drop-shadow-md transition-transform duration-600 ease-in-out',
                        isOpen ? 'z-0 rotate-x-180' : 'z-30'
                    )}
                >
                    <span className="bg-butter absolute inset-0 [clip-path:polygon(0_0,100%_0,50%_100%)]" />
                </span>

                {/* Wax seal */}
                <span
                    className={twMerge(
                        'bg-cocoa text-ivory ring-gold/60 ring-offset-cocoa absolute top-[58%] left-1/2 z-40 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full font-serif text-lg italic shadow-md ring-2 ring-offset-2 transition-all duration-300 md:size-16 md:text-xl',
                        isOpen && 'scale-75 opacity-0'
                    )}
                >
                    M&amp;G
                </span>
            </button>

            {/* 🧩 PROMPT */}
            <p
                className={twMerge(
                    'text-[10px] tracking-[0.35em] uppercase transition-opacity duration-300 md:text-xs',
                    isOpen ? 'opacity-0' : 'animate-pulse'
                )}
            >
                Tap to open
            </p>
        </div>
    );
};

export default EnvelopeIntro;
