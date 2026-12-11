// 📦 LIBRARIES IMPORT
import { NavLink, useLocation } from 'react-router';
import { twMerge } from 'tailwind-merge';
import { CalendarDays, Heart, MailCheck, Palette, type LucideIcon } from 'lucide-react';

/* ===================================================================== */
/*🧩 DOCK - Pill tab navigation fixed to the bottom of the screen*/

interface DockItem {
    to: string;
    label: string;
    icon: LucideIcon;
}

const DOCK_ITEMS: DockItem[] = [
    { to: '/', label: 'Event', icon: Heart },
    { to: '/details', label: 'Details', icon: CalendarDays },
    { to: '/theme', label: 'Theme', icon: Palette },
    { to: '/rsvp', label: 'RSVP', icon: MailCheck },
];

interface Props {
    className?: string;
}

const Dock: React.FC<Props> = ({ className }) => {
    const { pathname } = useLocation();
    const activeIndex = DOCK_ITEMS.findIndex(({ to }) => to === pathname);

    return (
        <nav
            aria-label="Main navigation"
            className={twMerge(
                'border-gold-light/60 bg-ivory/80 shadow-cocoa/15 fixed bottom-4 left-1/2 z-50 w-[min(calc(100vw-2rem),30rem)] -translate-x-1/2 rounded-full border p-1 shadow-lg backdrop-blur-xl',
                className
            )}
        >
            {/* Tabs are equal width, so the active pill slides by whole tab widths */}
            <div className="relative grid grid-cols-4">
                {/* 🧩 SLIDING ACTIVE PILL */}
                <span
                    aria-hidden="true"
                    className={twMerge(
                        'bg-cocoa shadow-cocoa/30 absolute inset-y-0 left-0 w-1/4 rounded-full shadow-md transition-transform duration-300 ease-out',
                        activeIndex === -1 && 'opacity-0'
                    )}
                    style={{ transform: `translateX(${Math.max(activeIndex, 0) * 100}%)` }}
                />

                {/* 🧩 TABS */}
                {DOCK_ITEMS.map(({ to, label, icon: Icon }) => (
                    <NavLink
                        key={to}
                        to={to}
                        end
                        className={({ isActive }) =>
                            twMerge(
                                'relative z-10 flex items-center justify-center gap-1.5 rounded-full py-2.5 text-[10px] tracking-[0.2em] uppercase transition-colors duration-300 sm:text-[11px]',
                                isActive ? 'text-ivory' : 'text-brown hover:text-cocoa'
                            )
                        }
                    >
                        <Icon className="hidden size-3.5 shrink-0 sm:block" strokeWidth={1.6} />
                        {label}
                    </NavLink>
                ))}
            </div>
        </nav>
    );
};

export default Dock;
