// 🧩 COMPONENTS IMPORT
import Monogram from '../shared/components/Monogram';

// 🧩 IMAGE IMPORT
// import CoupleImage from '../assets/images/couple.jpg';

/* ===================================================================== */
/*🧩 EVENT PAGE - Wedding introduction and celebration of love*/

// Generous sizes; the page scrolls when it is taller than the screen.
// Bottom padding keeps the content clear of the fixed Dock.

const EventPage = () => {
    const coupleImage = null;

    return (
        <section className="bg-ivory text-brown flex min-h-dvh w-full items-center justify-center px-6 pt-16 pb-36 md:px-10 md:pt-20">
            <div className="flex w-full max-w-6xl flex-col items-center gap-12 md:flex-row md:justify-center md:gap-16 lg:gap-24">
                {/* 🧩 COUPLE IMAGE */}
                <div className="bg-butter/50 shrink-0 p-3 md:p-4">
                    <div className="bg-linen flex aspect-3/4 w-[min(82vw,24rem)] items-center justify-center overflow-hidden md:w-[min(40vw,30rem)]">
                        {coupleImage ? (
                            <img
                                src={coupleImage}
                                alt="Grace and Meg"
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <span className="px-2 text-center font-serif text-lg italic md:text-xl">
                                Couple's Photograph
                            </span>
                        )}
                    </div>
                </div>

                {/* 🧩 WEDDING INTRODUCTION */}
                <div className="text-center md:max-w-xl">
                    <p className="text-xs tracking-[0.4em] uppercase md:text-sm">
                        The Beginning of Forever
                    </p>

                    <h1 className="text-cocoa mt-5 font-serif text-5xl leading-tight md:text-6xl lg:text-7xl">
                        A Celebration
                        <span className="block italic">of Love</span>
                    </h1>

                    {/* 🧩 DECORATIVE DIVIDER */}
                    <div className="my-8 flex items-center justify-center gap-4">
                        <span className="bg-gold-light h-px w-16 md:w-20" />
                        <span className="bg-gold-light h-2 w-2 rotate-45" />
                        <span className="bg-gold-light h-px w-16 md:w-20" />
                    </div>

                    {/* 🧩 BRIDE AND GROOM */}
                    <div className="text-cocoa font-serif text-3xl leading-snug md:text-4xl">
                        <h2>Grace Glorymae Bejec</h2>

                        <p className="text-gold my-2 text-4xl leading-tight italic md:text-5xl">
                            &amp;
                        </p>

                        <h2>Meg Franco P. Bacal</h2>
                    </div>

                    {/* 🧩 WEDDING DESCRIPTION */}
                    <div className="mx-auto mt-10 max-w-lg space-y-5 text-base leading-relaxed md:text-lg">
                        <p>
                            In the beautiful unfolding of life's seasons, two hearts have found a
                            home in one another. What began as a simple crossing of paths has
                            blossomed into a promise of a lifetime.
                        </p>

                        <p>
                            With grateful hearts, we invite you to celebrate the beginning of our
                            forever, surrounded by the warmth of those we hold dear, the beauty of
                            togetherness, and the enduring grace of love.
                        </p>
                    </div>

                    {/* 🧩 WEDDING MONOGRAM */}
                    <div className="mt-10 flex flex-col items-center">
                        <Monogram className="w-36 md:w-44" />

                        <p className="mt-2 text-[10px] tracking-[0.3em] uppercase md:text-xs">
                            Two Hearts, One Forever
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EventPage;
