// 📦 LIBRARIES IMPORT
import { useState } from 'react';
import { ImageIcon } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

// 🧩 IMAGE IMPORT
import GirlDressCodeImage from '../shared/assets/girl-dress-code.jfif';
import BoyDressCodeImage from '../shared/assets/boy-dress-code.jfif';

// 🧩 COMPONENTS IMPORT
import Monogram from '../shared/components/Monogram';

/* ===================================================================== */
/*🧩 THEME PAGE - Wedding aesthetic, color palette and guest attire*/

interface Palette {
    name: string;
    hex: string;
}

interface Attire {
    label: string;
    description: string;
    image: string;
    /** object-position class used to crop the portrait photo */
    imagePosition: string;
    colors: string[];
}

const PALETTE: Palette[] = [
    {
        name: 'Ivory',
        hex: '#FFFCF5',
    },
    {
        name: 'Butter Yellow',
        hex: '#F6E7A1',
    },
    {
        name: 'Mocha Brown',
        hex: '#795548',
    },
    {
        name: 'Almond',
        hex: '#E9DFD1',
    },
];

const ATTIRE: Attire[] = [
    {
        label: 'For the Ladies',
        description: 'Elegant dresses and flowing silhouettes.',
        image: GirlDressCodeImage,
        imagePosition: 'object-center',
        colors: ['#F6E7A1', '#795548', '#BDA183'],
    },
    {
        label: 'For the Gentlemen',
        description: 'Tailored suits and refined ensembles.',
        image: BoyDressCodeImage,
        // Keep his face in frame when the photo is cropped
        imagePosition: 'object-[center_40%]',
        colors: ['#65463B', '#96765D', '#C5AE90'],
    },
];

/* ===================================================================== */
/*🧩 ATTIRE IMAGE - Photograph with placeholder fallback*/

const AttireImage = ({ image, imagePosition, label }: Attire) => {
    const [hasError, setHasError] = useState(false);

    return (
        // Portrait frame to suit the full-length attire photos
        <div className="bg-linen relative flex aspect-4/5 w-full items-center justify-center overflow-hidden">
            {!hasError ? (
                <img
                    src={image}
                    alt={`${label} wedding attire inspiration`}
                    loading="lazy"
                    onError={() => setHasError(true)}
                    className={twMerge(
                        'h-full w-full object-cover transition-transform duration-700 group-hover:scale-105',
                        imagePosition
                    )}
                />
            ) : (
                <div className="flex flex-col items-center gap-2">
                    <ImageIcon className="text-gold size-9" strokeWidth={1} />

                    <span className="text-brown/70 font-serif text-base italic md:text-lg">
                        Attire Inspiration
                    </span>

                    <span className="text-[10px] tracking-[0.2em] uppercase">
                        Image Placeholder
                    </span>
                </div>
            )}
        </div>
    );
};

/* ===================================================================== */
/*🧩 THEME PAGE*/

const ThemePage = () => {
    return (
        <section className="bg-ivory text-brown flex min-h-dvh w-full justify-center px-6 pt-16 pb-36 md:px-10 md:pt-24">
            <div className="flex w-full max-w-5xl flex-col items-center text-center">
                {/* 🧩 HEADING */}
                <p className="text-xs tracking-[0.4em] uppercase md:text-sm">A Touch of Elegance</p>

                <h1 className="text-cocoa mt-4 font-serif text-5xl leading-tight md:text-7xl">
                    The Wedding <span className="italic">Theme</span>
                </h1>

                <p className="mt-4 font-serif text-lg italic md:text-xl">
                    Timeless elegance in warm and delicate hues.
                </p>

                {/* 🧩 DECORATIVE DIVIDER */}
                <div className="my-10 flex items-center justify-center gap-4">
                    <span className="bg-gold-light h-px w-16 md:w-24" />
                    <span className="bg-gold-light h-2 w-2 rotate-45" />
                    <span className="bg-gold-light h-px w-16 md:w-24" />
                </div>

                {/* 🧩 WEDDING THEME DESCRIPTION */}
                <p className="max-w-2xl text-base leading-relaxed md:text-lg">
                    Inspired by the softness of butter yellow and the richness of mocha brown, our
                    wedding embraces a celebration of warmth, romance, and understated
                    sophistication — where every delicate detail reflects the timeless beauty of
                    love.
                </p>

                {/* 🧩 COLOR PALETTE */}
                <div className="mt-20 flex flex-col items-center">
                    <p className="text-xs tracking-[0.35em] uppercase md:text-sm">
                        The Color Palette
                    </p>

                    <div className="mt-8 grid grid-cols-2 gap-x-12 gap-y-8 sm:grid-cols-4 md:gap-x-16">
                        {PALETTE.map(({ name, hex }) => (
                            <div key={name} className="flex flex-col items-center gap-3">
                                {/* 🧩 COLOR SWATCH */}
                                <div className="border-gold-light/60 rounded-full border p-1.5">
                                    <div
                                        style={{ backgroundColor: hex }}
                                        className="size-20 rounded-full shadow-inner transition-transform duration-300 hover:scale-105 md:size-24"
                                    />
                                </div>

                                <p className="font-serif text-base leading-tight md:text-lg">
                                    {name}
                                </p>

                                <p className="text-[10px] tracking-[0.2em] uppercase opacity-70">
                                    {hex}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 🧩 ATTIRE HEADING */}
                <div className="mt-20 flex w-full items-center justify-center gap-5">
                    <span className="bg-gold-light/60 h-px max-w-28 flex-1" />

                    <p className="shrink-0 text-xs tracking-[0.35em] uppercase md:text-sm">
                        Guest Attire
                    </p>

                    <span className="bg-gold-light/60 h-px max-w-28 flex-1" />
                </div>

                <p className="mt-3 font-serif text-lg italic md:text-xl">
                    An invitation to dress with grace and elegance.
                </p>

                {/* 🧩 ATTIRE INSPIRATION */}
                <div className="mt-10 grid w-full gap-8 md:grid-cols-2 md:gap-10">
                    {ATTIRE.map((attire) => (
                        <article key={attire.label} className="bg-butter/50 group p-2 md:p-2.5">
                            <div className="border-gold-light/60 bg-ivory flex h-full flex-col border p-2.5 md:p-3">
                                {/* 🧩 ATTIRE PHOTOGRAPH */}
                                <AttireImage {...attire} />

                                {/* 🧩 ATTIRE INFORMATION */}
                                <div className="flex flex-1 flex-col items-center px-4 pt-7 pb-6">
                                    <h2 className="text-cocoa font-serif text-3xl leading-tight italic md:text-4xl">
                                        {attire.label}
                                    </h2>

                                    <p className="mt-3 text-base leading-relaxed md:text-lg">
                                        {attire.description}
                                    </p>

                                    {/* 🧩 SUGGESTED ATTIRE COLORS */}
                                    <div className="mt-auto flex items-center justify-center gap-2.5 pt-5">
                                        {attire.colors.map((color) => (
                                            <span
                                                key={color}
                                                style={{ backgroundColor: color }}
                                                className="border-gold-light/40 size-6 rounded-full border"
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                {/* 🧩 GUEST ATTIRE REMINDER */}
                <div className="mt-16 flex max-w-2xl flex-col items-center">
                    <p className="font-serif text-lg leading-relaxed italic md:text-xl">
                        We kindly encourage our beloved guests to dress in harmony with our chosen
                        palette, allowing the beauty of our celebration to bloom in every detail.
                    </p>

                    <p className="mt-4 text-xs tracking-[0.2em] uppercase md:text-sm">
                        Kindly reserve white and ivory for the bride.
                    </p>
                </div>

                {/* 🧩 WEDDING MONOGRAM */}
                <div className="mt-12">
                    <Monogram />
                </div>
            </div>
        </section>
    );
};

export default ThemePage;
