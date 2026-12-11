// 📦 LIBRARIES IMPORT
import { useState } from 'react';
import { Check, CircleAlert, Clock } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

// 🧩 DATA IMPORT
import { findGuestByCode, type Guest } from '../shared/data/guests';

// 🧩 COMPONENTS IMPORT
import Monogram from '../shared/components/Monogram';

/* ===================================================================== */
/*🧩 RSVP PAGE - Guest enters their invitation code, then confirms or unconfirms*/

// Responses are kept in this browser's localStorage (code -> confirmed).
// There is no backend yet, so the couple cannot see these responses.
const STORAGE_KEY = 'wedding-rsvp-responses';

type Responses = Record<string, boolean>;

const loadResponses = (): Responses => {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') as Responses;
    } catch {
        return {};
    }
};

const saveResponses = (responses: Responses) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(responses));
    } catch {
        // Storage unavailable (private mode, blocked site data) - keep in memory only
    }
};

const RSVPPage = () => {
    const [code, setCode] = useState('');
    const [error, setError] = useState('');
    const [guest, setGuest] = useState<Guest | null>(null);
    const [responses, setResponses] = useState<Responses>(loadResponses);

    const isConfirmed = guest ? responses[guest.code] === true : false;
    // The card turns into a decorated invitation only for a confirmed guest
    const isInvitation = guest !== null && isConfirmed;

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!code.trim()) {
            setError('Please enter the code found on your invitation.');
            return;
        }

        const match = findGuestByCode(code);

        if (!match) {
            setError('We could not find that code. Please check your invitation and try again.');
            return;
        }

        setError('');
        setGuest(match);
    };

    const setConfirmed = (confirmed: boolean) => {
        if (!guest) return;

        const next = { ...responses, [guest.code]: confirmed };
        setResponses(next);
        saveResponses(next);
    };

    const resetLookup = () => {
        setGuest(null);
        setCode('');
        setError('');
    };

    return (
        <section className="bg-ivory text-brown flex min-h-dvh w-full justify-center px-6 pt-16 pb-36 md:px-10 md:pt-24">
            <div className="flex w-full max-w-3xl flex-col items-center text-center">
                {/* 🧩 HEADING */}
                <p className="text-xs tracking-[0.4em] uppercase md:text-sm">
                    Répondez S'il Vous Plaît
                </p>

                <h1 className="text-cocoa mt-4 font-serif text-5xl leading-tight md:text-7xl">
                    Kindly <span className="italic">Respond</span>
                </h1>

                <p className="mt-4 font-serif text-lg italic md:text-xl">
                    We would be honored to celebrate this day with you.
                </p>

                {/* 🧩 DECORATIVE DIVIDER */}
                <div className="my-10 flex items-center justify-center gap-4">
                    <span className="bg-gold-light h-px w-16 md:w-24" />
                    <span className="bg-gold-light h-2 w-2 rotate-45" />
                    <span className="bg-gold-light h-px w-16 md:w-24" />
                </div>

                {/* 🧩 RSVP CARD - plain until the guest confirms, then a decorated invitation */}
                <div
                    className={twMerge(
                        'relative w-full max-w-xl transition-all duration-700 ease-out',
                        isInvitation
                            ? 'from-butter via-gold-light/70 to-butter shadow-cocoa/20 mt-6 bg-linear-to-br p-2.5 shadow-2xl md:p-3'
                            : 'p-0'
                    )}
                >
                    {/* 🧩 WAX SEAL - only on the confirmed invitation */}
                    {isInvitation && (
                        <div
                            aria-hidden="true"
                            className="bg-ivory border-gold ring-ivory shadow-cocoa/30 absolute -top-10 left-1/2 z-10 flex size-20 -translate-x-1/2 items-center justify-center rounded-full border-2 p-1.5 shadow-lg ring-4"
                        >
                            <Monogram className="w-full md:w-full" />
                        </div>
                    )}

                    <div
                        className={twMerge(
                            'bg-ivory relative border px-5 py-12 transition-all duration-700 md:px-12 md:py-14',
                            isInvitation
                                ? 'border-gold outline-gold-light/70 outline -outline-offset-8'
                                : 'border-linen'
                        )}
                    >
                        {/* 🧩 CORNER FLOURISHES - only on the confirmed invitation */}
                        {isInvitation && (
                            <>
                                <span className="border-gold absolute top-4 left-4 size-5 border-t-2 border-l-2" />
                                <span className="border-gold absolute top-4 right-4 size-5 border-t-2 border-r-2" />
                                <span className="border-gold absolute bottom-4 left-4 size-5 border-b-2 border-l-2" />
                                <span className="border-gold absolute right-4 bottom-4 size-5 border-r-2 border-b-2" />
                            </>
                        )}

                        {!guest ? (
                            /* 🧩 STEP 1 - ENTER INVITATION CODE */
                            <form
                                onSubmit={handleSubmit}
                                noValidate
                                className="flex flex-col items-center"
                            >
                                <p className="text-xs tracking-[0.35em] uppercase md:text-sm">
                                    Your Invitation Code
                                </p>

                                <p className="mt-3 font-serif text-base italic md:text-lg">
                                    Please enter the code printed on your invitation.
                                </p>

                                <label htmlFor="rsvp-code" className="sr-only">
                                    Invitation code
                                </label>

                                <input
                                    id="rsvp-code"
                                    type="text"
                                    value={code}
                                    onChange={(event) => {
                                        setCode(event.target.value);
                                        if (error) setError('');
                                    }}
                                    placeholder="MG-XXXX"
                                    autoComplete="off"
                                    autoCapitalize="characters"
                                    spellCheck={false}
                                    aria-invalid={error ? true : undefined}
                                    aria-describedby={error ? 'rsvp-code-error' : undefined}
                                    className="border-gold-light text-cocoa placeholder:text-gold-light focus:border-cocoa mt-8 w-full max-w-xs border-b bg-transparent py-3 text-center font-serif text-2xl tracking-[0.3em] uppercase transition-colors outline-none md:text-3xl"
                                />

                                {/* 🧩 ERROR MESSAGE */}
                                <p
                                    id="rsvp-code-error"
                                    role="alert"
                                    className="mt-4 flex min-h-5 items-center gap-1.5 text-sm text-red-800/80"
                                >
                                    {error && (
                                        <>
                                            <CircleAlert
                                                className="size-4 shrink-0"
                                                strokeWidth={1.5}
                                            />
                                            {error}
                                        </>
                                    )}
                                </p>

                                <button
                                    type="submit"
                                    className="bg-cocoa text-ivory hover:bg-brown shadow-cocoa/20 mt-6 rounded-full px-10 py-3.5 text-xs tracking-[0.3em] uppercase shadow-md transition-colors duration-300"
                                >
                                    Find My Invitation
                                </button>
                            </form>
                        ) : (
                            /* 🧩 STEP 2 - GUEST FOUND, CONFIRM OR UNCONFIRM */
                            <div className="flex flex-col items-center">
                                <p
                                    className={twMerge(
                                        'text-[11px] tracking-[0.25em] uppercase md:text-sm md:tracking-[0.35em]',
                                        isConfirmed ? 'text-gold mt-2' : 'text-brown/70'
                                    )}
                                >
                                    {isConfirmed ? 'You Are Cordially Invited' : 'Dear Guest'}
                                </p>

                                <h2
                                    className={twMerge(
                                        'mt-4 font-serif text-4xl leading-tight md:text-5xl',
                                        isConfirmed ? 'text-cocoa italic' : 'text-brown'
                                    )}
                                >
                                    {guest.name}
                                </h2>

                                {/* Gold diamond divider on the invitation, a plain rule otherwise */}
                                {isConfirmed ? (
                                    <div className="my-6 flex items-center justify-center gap-3">
                                        <span className="bg-gold-light h-px w-10" />
                                        <span className="bg-gold h-1.5 w-1.5 rotate-45" />
                                        <span className="bg-gold-light h-px w-10" />
                                    </div>
                                ) : (
                                    <span className="bg-linen my-6 h-px w-12" />
                                )}

                                {/* 🧩 RSVP STATUS */}
                                <p
                                    aria-live="polite"
                                    className={twMerge(
                                        'flex items-center gap-2 rounded-full text-[11px] tracking-[0.15em] whitespace-nowrap uppercase md:text-sm md:tracking-[0.25em]',
                                        isConfirmed
                                            ? 'bg-cocoa text-ivory shadow-cocoa/20 px-5 py-2 shadow-md'
                                            : 'border-linen text-brown/70 border px-5 py-2'
                                    )}
                                >
                                    {isConfirmed ? (
                                        <>
                                            <Check
                                                className="text-butter size-4"
                                                strokeWidth={2.5}
                                            />
                                            Attendance Confirmed
                                        </>
                                    ) : (
                                        <>
                                            <Clock className="size-4" strokeWidth={1.5} />
                                            Not Yet Confirmed
                                        </>
                                    )}
                                </p>

                                {isConfirmed ? (
                                    <>
                                        <p className="mt-6 max-w-sm font-serif text-base leading-relaxed italic md:text-lg">
                                            Thank you! We are overjoyed that you will celebrate with
                                            us.
                                        </p>

                                        {/* 🧩 INVITATION DETAILS */}
                                        <div className="border-gold-light/70 mt-6 w-full max-w-sm border-y py-4">
                                            <p className="text-cocoa font-serif text-lg md:text-xl">
                                                Saturday, May 8, 2027
                                            </p>
                                            <p className="mt-1 text-[11px] tracking-[0.15em] uppercase md:text-xs md:tracking-[0.25em]">
                                                Two O'Clock in the Afternoon
                                            </p>
                                            <p className="mt-3 font-serif text-base italic">
                                                San Lorenzo Ruiz Church
                                            </p>
                                            <p className="text-[10px] tracking-[0.15em] uppercase opacity-80 md:text-[11px] md:tracking-[0.2em]">
                                                Reception at Cove Garden
                                            </p>
                                        </div>
                                    </>
                                ) : (
                                    <p className="text-brown/80 mt-6 max-w-sm font-serif text-base leading-relaxed italic md:text-lg">
                                        Will you join us on May 8, 2027 as we begin our forever?
                                    </p>
                                )}

                                {/* 🧩 CONFIRM / UNCONFIRM BUTTON */}
                                {isConfirmed ? (
                                    <button
                                        type="button"
                                        onClick={() => setConfirmed(false)}
                                        className="border-gold-light text-brown hover:border-cocoa hover:text-cocoa mt-8 rounded-full border px-8 py-3 text-[11px] tracking-[0.3em] uppercase transition-colors duration-300"
                                    >
                                        Unconfirm RSVP
                                    </button>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => setConfirmed(true)}
                                        className="bg-cocoa text-ivory hover:bg-brown shadow-cocoa/20 mt-8 inline-flex items-center gap-2 rounded-full px-10 py-3.5 text-xs tracking-[0.3em] uppercase shadow-md transition-colors duration-300"
                                    >
                                        <Check className="size-4" strokeWidth={2} />
                                        Confirm RSVP
                                    </button>
                                )}

                                <button
                                    type="button"
                                    onClick={resetLookup}
                                    className="text-gold hover:text-cocoa decoration-gold-light mt-6 text-[11px] tracking-[0.2em] uppercase underline-offset-4 transition-colors hover:underline"
                                >
                                    Not you? Enter a different code
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* 🧩 CLOSING MESSAGE */}
                <div className="mt-16 flex flex-col items-center">
                    <p className="font-serif text-lg leading-relaxed italic md:text-xl">
                        Your presence is the greatest gift of all.
                    </p>

                    <Monogram className="mt-4" />
                </div>
            </div>
        </section>
    );
};

export default RSVPPage;
