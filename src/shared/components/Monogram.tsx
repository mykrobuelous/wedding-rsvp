// 📦 LIBRARIES IMPORT
import { twMerge } from 'tailwind-merge';

// 🧩 IMAGE IMPORT
import MonogramImage from '../assets/monogram.png';

/* ===================================================================== */
/*🧩 MONOGRAM - The couple's floral M & G monogram (transparent PNG)*/

interface Props {
    className?: string;
}

const Monogram: React.FC<Props> = ({ className }) => {
    return (
        <img
            src={MonogramImage}
            alt="M & G monogram"
            loading="lazy"
            className={twMerge('aspect-square w-32 object-contain md:w-40', className)}
        />
    );
};

export default Monogram;
