// src/data/projects.ts

// Image Imports (Exact match to your VS Code folder structure)
import img1 from '../assets/images/Activity 1 - Introduction.png';
import img2 from '../assets/images/Activity 2 - Speed Text.png';
import img3 from '../assets/images/Activity 3 - Blood Effect.png';
import img4 from '../assets/images/Activity 4 - Burning Text Effect.png';
import img5 from '../assets/images/Activity 5 - Layer Masks IceTea.png';
import img6 from '../assets/images/Activity 6 - MIniture Concept.png';
import img7 from '../assets/images/Activity 7 - Cartoonize.png';
import img8 from '../assets/images/Activity 8 - Old Photo Restoration.png';
import img9 from '../assets/images/Activity 9 - Beach Graphic.png';
import img10 from '../assets/images/Activity 10 - FigCartoon.png';
import img11 from '../assets/images/Activity 11 - ImageOnText.png';
import img12 from '../assets/images/Activity 12 - Invitation.png';
import img13 from '../assets/images/Activity 13 - Tarp Design.png';

// PSD Imports (using ?url so Vite handles large files properly)
import psd1 from '../assets/psd/Activity 1 - Orientation.psd?url';
import psd2 from '../assets/psd/Activity 2 - Speed Type Text.psd?url';
import psd3 from '../assets/psd/Activity 3 - Blood Effect.psd?url';
import psd4 from '../assets/psd/Activity 4 - Burning Text Effect.psd?url';
import psd5 from '../assets/psd/Activity 5 - 5 Layer Masks - Meryenda.psd?url';
import psd6 from '../assets/psd/Activity 6 - pano nga ulit.psd?url';
import psd7 from '../assets/psd/Activity 7.psd?url';
// Note: No Activity 8 PSD
import psd9 from '../assets/psd/Activity 9 - Beac.psd?url';
import psd10 from '../assets/psd/Activity 10.psd?url';
import psd11 from '../assets/psd/Activity 11.psd?url';
import psd12 from '../assets/psd/Activity 12.psd?url';
import psd13 from '../assets/psd/Activity 13 Tarp Design.psd?url';

export interface Project {
    id: string;
    title: string;
    thumbnailUrl: string;
    psdUrl: string; // Optional string, if empty it means no PSD available
    description: string;
    date: string;
    colors: string[];
}

export const projectsData: Project[] = [
    {
        id: "1", title: "Activity 1 - Introduction", thumbnailUrl: img1, psdUrl: psd1,
        description: "Typography and masking exercise featuring a famous Socrates quote over a historical Greek ruins background.",
        date: "April 2026", colors: ["#8C4F34", "#E5D0A1", "#2C3E50"]
    },
    {
        id: "2", title: "Activity 2 - Speed Text", thumbnailUrl: img2, psdUrl: psd2,
        description: "Dynamic neon typography execution utilizing motion blur and outer glow effects to simulate velocity and energy.",
        date: "March 2026", colors: ["#FF0000", "#5C0000", "#000000"]
    },
    {
        id: "3", title: "Activity 3 - Blood Effect", thumbnailUrl: img3, psdUrl: psd3,
        description: "Advanced liquid texture manipulation using displacement maps and blending options to create realistic dripping fluid text.",
        date: "March 2026", colors: ["#B91C1C", "#7F1D1D", "#000000"]
    },
    {
        id: "4", title: "Activity 4 - Burning Text", thumbnailUrl: img4, psdUrl: psd4,
        description: "Combustion simulation utilizing flame assets and smudge tools mapped onto text with screen and linear dodge blend modes.",
        date: "February 2026", colors: ["#F97316", "#EA580C", "#000000"]
    },
    {
        id: "5", title: "Activity 5 - Layer Masks", thumbnailUrl: img5, psdUrl: psd5,
        description: "Food advertisement concept combining multiple isolated images using layer masks, drop shadows, and stroke outlines.",
        date: "February 2026", colors: ["#FDE047", "#D97706", "#4338CA"]
    },
    {
        id: "6", title: "Activity 6 - Miniature Concept", thumbnailUrl: img6, psdUrl: psd6,
        description: "Surreal composite photography scaling down a subject to miniature size, placed seamlessly onto a rock with contact shadows.",
        date: "January 2026", colors: ["#A8A29E", "#D4D4D8", "#1F2937"]
    },
    {
        id: "7", title: "Activity 7 - Cartoonize", thumbnailUrl: img7, psdUrl: psd7,
        description: "Digital illustration technique transforming a live photograph into a vibrant, flat-color vector-style cartoon portrait.",
        date: "January 2026", colors: ["#A855F7", "#F472B6", "#0EA5E9"]
    },
    {
        id: "8", title: "Activity 8 - Photo Restoration", thumbnailUrl: img8, psdUrl: "", // Empty string means no PSD
        description: "Historical photo restoration process involving scratch removal, noise reduction, and digital colorization of a vintage portrait. (Note: PSD source unavailable).",
        date: "December 2025", colors: ["#4C1D95", "#9F1239", "#064E3B"]
    },
    {
        id: "9", title: "Activity 9 - Beach Graphic", thumbnailUrl: img9, psdUrl: psd9,
        description: "Vector-style sunset landscape using layered shapes, gradient overlays, and custom silhouette masking for the trees and grass.",
        date: "December 2025", colors: ["#EAB308", "#EF4444", "#15803D"]
    },
    {
        id: "10", title: "Activity 10 - FigCartoon", thumbnailUrl: img10, psdUrl: psd10,
        description: "Character design utilizing shape tools, layer styles, and a hypnotic spiral background to create a striking cartoon face.",
        date: "November 2025", colors: ["#F59E0B", "#78350F", "#FFFFFF"]
    },
    {
        id: "11", title: "Activity 11 - Image On Text", thumbnailUrl: img11, psdUrl: psd11,
        description: "Typographic clipping mask technique embedding a group photo inside bold text characters, completed with drop shadows and strokes.",
        date: "November 2025", colors: ["#6B7280", "#374151", "#EF4444"]
    },
    {
        id: "12", title: "Activity 12 - Invitation", thumbnailUrl: img12, psdUrl: psd12,
        description: "Professional Marvel Avengers-themed invitation layout integrating typography with image blending techniques.",
        date: "October 2025", colors: ["#3B82F6", "#1E40AF", "#F3F4F6"]
    },
    {
        id: "13", title: "Activity 13 - Tarp Design", thumbnailUrl: img13, psdUrl: psd13,
        description: "Large-format print design layout accounting for CMYK color space, high-resolution assets, and safe margin bleeding.",
        date: "October 2025", colors: ["#10B981", "#047857", "#D4AF37"]
    },
];