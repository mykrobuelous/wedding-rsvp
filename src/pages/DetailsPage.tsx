// 📦 LIBRARIES IMPORT
import { MapPin } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

// 🧩 IMAGE IMPORT
import ChurchImage from '../shared/assets/church.webp';
import ReceptionImage from '../shared/assets/reception.jfif';

// 🧩 COMPONENTS IMPORT
import Monogram from '../shared/components/Monogram';

/* ===================================================================== */
/*🧩 DETAILS PAGE - Wedding date, time and venues*/

interface Venue {
    number: string;
    label: string;
    name: string;
    description: string;
    image: string;
    imagePosition: string;
}

const VENUES: Venue[] = [
    {
        number: 'I',
        label: 'The Ceremony',
        name: 'San Lorenzo Ruiz Church',
        description: 'Where our forever begins.',
        image: ChurchImage,
        // Crop toward the top: the source photo has slider arrows baked into its bottom edge.
        // The 2:1 frame is wide enough to cut them off; a taller frame would show them.
        imagePosition: 'object-top',
    },
    {
        number: 'II',
        label: 'The Reception',
        name: 'Cove Garden',
        description: 'Where love is celebrated.',
        image: ReceptionImage,
        imagePosition: 'object-center',
    },
];

const mapsUrl = (place: string) =>
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;

const DetailsPage = () => {
    return (
        <section className="bg-ivory text-brown flex min-h-dvh w-full justify-center px-6 pt-16 pb-36 md:px-10 md:pt-24">
            <div className="flex w-full max-w-5xl flex-col items-center text-center">
                {/* 🧩 HEADING */}
                <p className="text-xs tracking-[0.4em] uppercase md:text-sm">
                    Kindly Save the Date
                </p>

                <h1 className="text-cocoa mt-4 font-serif text-5xl leading-tight md:text-7xl">
                    The Wedding <span className="italic">Details</span>
                </h1>

                <p className="mt-4 font-serif text-lg italic md:text-xl">
                    A beautiful day to remember, a lifetime to cherish.
                </p>

                {/* 🧩 DECORATIVE DIVIDER */}
                <div className="my-10 flex items-center justify-center gap-4">
                    <span className="bg-gold-light h-px w-16 md:w-24" />
                    <span className="bg-gold-light h-2 w-2 rotate-45" />
                    <span className="bg-gold-light h-px w-16 md:w-24" />
                </div>

                {/* 🧩 DATE & TIME */}
                <time dateTime="2027-05-08T14:00" className="flex flex-col items-center">
                    <span className="text-sm tracking-[0.6em] uppercase md:text-base">May</span>

                    <div className="mt-2 flex items-center justify-center gap-5 md:gap-10">
                        <span className="border-gold-light w-28 border-y py-3 text-xs tracking-[0.25em] uppercase md:w-44 md:text-sm">
                            Saturday
                        </span>

                        <span className="text-cocoa font-serif text-8xl leading-none md:text-9xl">
                            8
                        </span>

                        <span className="border-gold-light w-28 border-y py-3 text-xs tracking-[0.25em] uppercase md:w-44 md:text-sm">
                            2027
                        </span>
                    </div>

                    <span className="text-cocoa mt-4 font-serif text-xl italic md:text-2xl">
                        at two o'clock in the afternoon
                    </span>
                </time>

                {/* 🧩 VENUE INTRODUCTION */}
                <div className="mt-20 flex w-full items-center justify-center gap-5">
                    <span className="bg-gold-light/50 h-px max-w-28 flex-1" />

                    <p className="shrink-0 text-xs tracking-[0.35em] uppercase md:text-sm">
                        Where We Celebrate
                    </p>

                    <span className="bg-gold-light/50 h-px max-w-28 flex-1" />
                </div>

                {/* 🧩 WEDDING VENUES */}
                <div className="mt-10 grid w-full gap-8 md:grid-cols-2 md:gap-10">
                    {VENUES.map(({ number, label, name, description, image, imagePosition }) => (
                        <article key={label} className="bg-butter/60 group p-2 md:p-2.5">
                            <div className="border-gold-light/60 bg-ivory flex h-full flex-col border p-2.5 md:p-3">
                                {/* 🧩 VENUE PHOTOGRAPH */}
                                <div className="relative overflow-hidden">
                                    <img
                                        src={image}
                                        alt={name}
                                        loading="lazy"
                                        className={twMerge(
                                            'bg-linen aspect-2/1 w-full object-cover transition-transform duration-700 group-hover:scale-105',
                                            imagePosition
                                        )}
                                    />

                                    <div className="bg-cocoa/5 pointer-events-none absolute inset-0" />
                                </div>

                                {/* 🧩 VENUE INFORMATION */}
                                <div className="flex flex-1 flex-col items-center gap-2 px-4 pt-7 pb-6">
                                    <span
                                        aria-hidden="true"
                                        className="text-gold font-serif text-xl leading-none italic"
                                    >
                                        {number}
                                    </span>

                                    <p className="text-xs tracking-[0.3em] uppercase">{label}</p>

                                    <h2 className="text-cocoa font-serif text-3xl leading-tight md:text-4xl">
                                        {name}
                                    </h2>

                                    <p className="font-serif text-base italic md:text-lg">
                                        {description}
                                    </p>

                                    {/* 🧩 DECORATIVE DIVIDER */}
                                    <span className="bg-gold-light/80 my-2 h-px w-12" />

                                    {/* 🧩 GOOGLE MAPS LINK */}
                                    <a
                                        href={mapsUrl(name)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Get directions to ${name}`}
                                        className="text-gold hover:text-cocoa decoration-gold-light inline-flex items-center gap-2 py-1 text-xs tracking-[0.2em] uppercase underline-offset-4 transition-colors duration-300 hover:underline"
                                    >
                                        <MapPin className="size-3.5" strokeWidth={1.5} />
                                        Get Directions
                                    </a>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                {/* 🧩 CLOSING MESSAGE */}
                <div className="mt-20 flex flex-col items-center">
                    <p className="font-serif text-lg leading-relaxed italic md:text-xl">
                        Your presence will make our day all the more beautiful.
                    </p>

                    <Monogram className="mt-4" />
                </div>
            </div>
        </section>
    );
};

export default DetailsPage;
