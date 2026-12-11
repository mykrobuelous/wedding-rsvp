/* ===================================================================== */
/*🧩 GUESTS - Invitation codes and guest names (sample data)*/

export interface Guest {
    /** Code printed on the invitation. Matching is case-insensitive. */
    code: string;
    name: string;
}

export const GUESTS: Guest[] = [
    { code: 'MG-A7K2', name: 'Andrea Santos' },
    { code: 'MG-B3R9', name: 'Bianca Reyes' },
    { code: 'MG-C5T1', name: 'Carlo Mendoza' },
    { code: 'MG-D8W4', name: 'Daniela Cruz' },
    { code: 'MG-E2N6', name: 'Enrico Villanueva' },
    { code: 'MG-F9P3', name: 'Francesca Lim' },
    { code: 'MG-G4H8', name: 'Gabriel Torres' },
    { code: 'MG-H6J5', name: 'Hannah Dela Rosa' },
    { code: 'MG-J1L7', name: 'Joshua Navarro' },
    { code: 'MG-K3M2', name: 'Katrina Aquino' },
    { code: 'MG-Y8P4', name: 'Yanka Patricia Guarin' },
];

export const normalizeCode = (code: string) => code.trim().toUpperCase();

export const findGuestByCode = (code: string): Guest | undefined => {
    const normalized = normalizeCode(code);
    return GUESTS.find((guest) => guest.code === normalized);
};
