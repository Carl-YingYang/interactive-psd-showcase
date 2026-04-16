import React, { useState, useEffect, useRef } from 'react';
import {
    motion,
    AnimatePresence,
    useMotionValue,
    useSpring,
    useTransform,
    useAnimationFrame,
    type Variants
} from 'framer-motion';

/* ==============================================================================
   1. ASSET IMPORTS & DATA EXPORT (Clean Architecture)
   ============================================================================== */
import pfpImg from '../assets/pfp/pfp.png';
import { projectsData, type Project } from '../data/projects';

/* ==============================================================================
   2. INLINE SVG ICONS (Clean & Minimal)
   ============================================================================== */
const Icons = {
    Download: () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>,
    Close: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>,
    Info: () => <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></svg>,
    Calendar: () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>,
    Palette: () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="13.5" cy="5.5" r="1.5" /><circle cx="18.5" cy="9.5" r="1.5" /><circle cx="18.5" cy="14.5" r="1.5" /><circle cx="13.5" cy="18.5" r="1.5" /><circle cx="8.5" cy="14.5" r="1.5" /><circle cx="8.5" cy="9.5" r="1.5" /><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" /></svg>,
    Search: () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>,
    ChevronRight: () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
};

/* ==============================================================================
   3. UTILITY HOOKS
   ============================================================================== */
function useLockBodyScroll(isLocked: boolean) {
    useEffect(() => {
        document.body.style.overflow = isLocked ? 'hidden' : 'unset';
        return () => { document.body.style.overflow = 'unset'; };
    }, [isLocked]);
}

function useKeyPress(targetKey: string, handler: () => void) {
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === targetKey) handler();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [targetKey, handler]);
}

/* ==============================================================================
   4. AMBIENT UI COMPONENTS
   ============================================================================== */
const GlassBadge = ({ children, icon: Icon }: { children: React.ReactNode, icon?: React.ElementType }) => (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-sm text-[10px] md:text-xs font-medium text-gray-300 tracking-wider uppercase">
        {Icon && <span className="text-violet-400"><Icon /></span>}
        {children}
    </div>
);

const AnimatedAmbientBackground = () => (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
            animate={{ x: [0, 100, -100, 0], y: [0, -100, 100, 0], scale: [1, 1.2, 0.8, 1] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-violet-900/20 blur-[120px] mix-blend-screen"
        />
        <motion.div
            animate={{ x: [0, -150, 100, 0], y: [0, 150, -50, 0], scale: [1, 0.9, 1.1, 1] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-blue-900/10 blur-[150px] mix-blend-screen"
        />
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />
    </div>
);

/* ==============================================================================
   5. DRAGGABLE + AUTO-INFINITE ENGINE
   ============================================================================== */
const DraggableInfiniteMarquee = ({ setSelectedProject }: { setSelectedProject: (p: Project) => void }) => {
    const items = [...projectsData, ...projectsData, ...projectsData, ...projectsData];
    const x = useMotionValue(0);
    const containerRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);
    const [isDragging, setIsDragging] = useState(false);

    useAnimationFrame((t, delta) => {
        if (isHovered || isDragging) return;
        const moveBy = -0.7 * (delta / 16);
        let newX = x.get() + moveBy;
        const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
        const itemWidth = isMobile ? 316 : 512;
        const setWidth = projectsData.length * itemWidth;

        if (newX <= -setWidth) {
            newX += setWidth;
        } else if (newX > 0) {
            newX -= setWidth;
        }
        x.set(newX);
    });

    return (
        <div
            className="relative w-full overflow-hidden py-10"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <motion.div
                ref={containerRef}
                style={{ x }}
                drag="x"
                dragConstraints={{ left: -10000, right: 1000 }}
                onDragStart={() => setIsDragging(true)}
                onDragEnd={() => setIsDragging(false)}
                dragElastic={0.15}
                className="flex gap-4 md:gap-8 px-4 md:px-8 items-center w-max cursor-grab active:cursor-grabbing"
            >
                {items.map((project, index) => (
                    <SlideCard
                        key={`${project.id}-${index}`}
                        project={project}
                        onClick={() => {
                            if (!isDragging) setSelectedProject(project);
                        }}
                    />
                ))}
            </motion.div>
        </div>
    );
};

/* ==============================================================================
   6. 3D TILT + HIGH DRAMA CENTER FOCUS SLIDE CARD
   ============================================================================== */
const SlideCard = ({ project, onClick, isStatic = false }: { project: Project, onClick: () => void, isStatic?: boolean }) => {
    const cardRef = useRef<HTMLDivElement>(null);

    const xTilt = useMotionValue(0);
    const yTilt = useMotionValue(0);
    const mouseXSpring = useSpring(xTilt, { stiffness: 150, damping: 20 });
    const mouseYSpring = useSpring(yTilt, { stiffness: 150, damping: 20 });

    const rawScale = useMotionValue(isStatic ? 1 : 0.65);
    const rawOpacity = useMotionValue(isStatic ? 1 : 0.2);
    const smoothScale = useSpring(rawScale, { stiffness: 100, damping: 20 });
    const smoothOpacity = useSpring(rawOpacity, { stiffness: 100, damping: 20 });

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], isMobile ? ["0deg", "0deg"] : ["6deg", "-6deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], isMobile ? ["0deg", "0deg"] : ["-6deg", "6deg"]);

    useAnimationFrame(() => {
        if (!cardRef.current || isStatic) return;
        const rect = cardRef.current.getBoundingClientRect();
        const screenCenter = window.innerWidth / 2;
        const cardCenter = rect.left + rect.width / 2;
        const distance = Math.abs(screenCenter - cardCenter);
        const maxDist = window.innerWidth / 1.5;
        const ratio = Math.max(1 - distance / maxDist, 0);

        rawScale.set(0.65 + ratio * 0.4);
        rawOpacity.set(0.2 + ratio * 0.8);
    });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current || isMobile) return;
        const rect = cardRef.current.getBoundingClientRect();
        const mouseX = (e.clientX - rect.left) / rect.width - 0.5;
        const mouseY = (e.clientY - rect.top) / rect.height - 0.5;
        xTilt.set(mouseX);
        yTilt.set(mouseY);
    };

    const handleMouseLeave = () => {
        if (isMobile) return;
        xTilt.set(0);
        yTilt.set(0);
    };

    return (
        <motion.div
            ref={cardRef}
            style={{ perspective: 1500, scale: smoothScale, opacity: smoothOpacity }}
            className={`flex-none w-[300px] md:w-[480px] shrink-0 transition-shadow ${isStatic ? 'snap-start' : 'snap-center'}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={onClick}
        >
            <motion.div
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                className="w-full aspect-[4/3] relative rounded-2xl md:rounded-[2rem] overflow-hidden bg-white/[0.02] border border-white/[0.05] shadow-[0_4px_20px_rgba(0,0,0,0.3)] md:shadow-[0_8px_32px_rgba(0,0,0,0.3)] group transition-all duration-300 hover:border-white/[0.15] hover:shadow-[0_15px_50px_rgba(139,92,246,0.15)]"
            >
                <motion.div style={{ transform: isMobile ? "none" : "translateZ(30px)" }} className="absolute inset-0 z-10 p-2 md:p-3">
                    <div className="w-full h-full rounded-xl md:rounded-[1.2rem] overflow-hidden relative">
                        <img
                            src={project.thumbnailUrl}
                            alt={project.title}
                            draggable="false"
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="absolute inset-0 border-[1px] border-white/20 rounded-xl md:rounded-[1.2rem] mix-blend-overlay pointer-events-none z-20 shadow-[inset_0_0_30px_rgba(255,255,255,0.1)]" />

                        <div className="absolute bottom-4 left-4 right-4 md:bottom-5 md:left-5 md:right-5 flex flex-col gap-1 z-30">
                            <h3 className="text-base md:text-xl font-bold text-white tracking-wide transform translate-y-0 md:translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                                {project.title}
                            </h3>
                            <p className="hidden md:block text-xs text-gray-400 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                Click to inspect
                            </p>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </motion.div>
    );
};

/* ==============================================================================
   7. SEARCH MODAL COMPONENT (Center Overlay)
   ============================================================================== */
const SearchModal = ({
    isOpen,
    onClose,
    onSelect
}: {
    isOpen: boolean,
    onClose: () => void,
    onSelect: (p: Project) => void
}) => {
    const [query, setQuery] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isOpen) setTimeout(() => inputRef.current?.focus(), 100);
    }, [isOpen]);

    const filteredProjects = projectsData.filter(project =>
        project.title.toLowerCase().includes(query.toLowerCase()) ||
        project.description.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    // Mobile friendly padding and positioning
                    className="fixed inset-0 z-[60] flex items-start justify-center pt-[8vh] md:pt-[15vh] px-4 pb-4 bg-black/60 backdrop-blur-md overflow-hidden"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -20 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-xl max-h-[85vh] bg-[#0a0a0a]/95 border border-white/10 rounded-2xl shadow-[0_30px_100px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col backdrop-blur-3xl"
                    >
                        {/* Search Input Header */}
                        <div className="flex items-center px-4 py-3 md:py-4 border-b border-white/5 bg-white/[0.02] shrink-0">
                            <div className="text-gray-400 mr-3"><Icons.Search /></div>
                            <input
                                ref={inputRef}
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Search projects..."
                                className="flex-1 bg-transparent border-none text-white text-sm md:text-base placeholder-gray-500 focus:outline-none"
                            />
                            <button onClick={onClose} className="p-1.5 rounded-md text-gray-500 hover:text-white hover:bg-white/10 transition-colors ml-2">
                                <Icons.Close />
                            </button>
                        </div>

                        {/* Search Results List */}
                        <div className="flex-1 overflow-y-auto p-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                            {filteredProjects.length > 0 ? (
                                <div className="flex flex-col gap-1">
                                    {filteredProjects.map(project => (
                                        <div
                                            key={project.id}
                                            onClick={() => {
                                                onSelect(project);
                                                onClose();
                                            }}
                                            className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 cursor-pointer transition-colors group"
                                        >
                                            <div className="w-12 h-10 md:w-14 md:h-10 rounded-md overflow-hidden shrink-0 border border-white/10">
                                                <img src={project.thumbnailUrl} alt={project.title} className="w-full h-full object-cover" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h4 className="text-xs md:text-sm font-semibold text-white truncate">{project.title}</h4>
                                                <p className="text-[9px] md:text-[10px] text-gray-500 truncate">{project.date}</p>
                                            </div>
                                            <div className="text-gray-600 group-hover:text-white transition-colors mr-2">
                                                <Icons.ChevronRight />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="py-10 px-4 text-center flex flex-col items-center gap-3 text-gray-500">
                                    <div className="p-3 rounded-full bg-white/5"><Icons.Search /></div>
                                    <p className="text-sm">No results found for "{query}"</p>
                                </div>
                            )}
                        </div>

                        {/* Search Footer Details */}
                        <div className="px-4 py-3 border-t border-white/5 bg-black/50 text-[10px] text-gray-600 flex justify-between shrink-0">
                            <span>{filteredProjects.length} results</span>
                            <span className="hidden md:block">Press <kbd className="px-1.5 py-0.5 rounded bg-white/10 mx-1 font-mono">ESC</kbd> to close</span>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

/* ==============================================================================
   8. MAIN COMPONENT
   ============================================================================== */
export default function Gallery() {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    useLockBodyScroll(!!selectedProject || isSearchOpen);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                setIsSearchOpen(true);
            }
            if (e.key === 'Escape') {
                if (selectedProject) setSelectedProject(null);
                else if (isSearchOpen) setIsSearchOpen(false);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedProject, isSearchOpen]);

    const fadeUp: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: (custom: number) => ({
            opacity: 1, y: 0, transition: { delay: custom * 0.15, duration: 0.8, ease: [0.2, 0.65, 0.3, 0.9] }
        })
    };

    const glassModalVariants: Variants = {
        hidden: { opacity: 0, scale: 0.95, backdropFilter: "blur(0px)" },
        visible: {
            opacity: 1, scale: 1, backdropFilter: "blur(20px)",
            transition: { type: "spring", damping: 25, stiffness: 200 }
        },
        exit: {
            opacity: 0, scale: 0.98, backdropFilter: "blur(0px)",
            transition: { duration: 0.25 }
        }
    };

    return (
        <div className="min-h-screen bg-[#050505] text-gray-100 font-sans selection:bg-violet-900/40 selection:text-white relative overflow-x-hidden [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">

            <AnimatedAmbientBackground />

            {/* Search Overlay Component */}
            <SearchModal
                isOpen={isSearchOpen}
                onClose={() => setIsSearchOpen(false)}
                onSelect={setSelectedProject}
            />

            {/* --- HERO SECTION --- */}
            <section className="relative z-10 pt-20 md:pt-32 pb-2 md:pb-4 px-4 md:px-6 flex flex-col items-center text-center">

                <div className="relative flex flex-col items-center justify-center pt-6 md:pt-8 mb-0 md:mb-0 w-full">

                    {/* User Profile Picture Layered Behind */}
                    <motion.div
                        custom={0} initial="hidden" animate="visible" variants={fadeUp}
                        className="absolute -top-6 md:-top-16 z-0"
                    >
                        <div className="w-20 h-20 md:w-44 md:h-44 rounded-full overflow-hidden border border-white/5 shadow-[0_0_50px_rgba(139,92,246,0.25)] bg-black/80 backdrop-blur-sm relative">
                            <img
                                src={pfpImg}
                                alt="Carl Micky Nieva"
                                className="w-full h-full object-cover opacity-80 mix-blend-luminosity"
                            />
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-900/10 to-violet-900/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                        </div>
                    </motion.div>

                    {/* Text Stack */}
                    <div className="relative z-10 pt-10 md:pt-24 flex flex-col items-center text-center">
                        <motion.h1
                            custom={1} initial="hidden" animate="visible" variants={fadeUp}
                            className="text-3xl sm:text-4xl md:text-6xl font-extrabold tracking-tighter text-white uppercase py-1 md:py-2 drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)]"
                        >
                            CARL MICKY <span className="text-transparent bg-clip-text bg-gradient-to-br from-violet-400 to-gray-500">NIEVA.</span>
                        </motion.h1>

                        <motion.p
                            custom={2} initial="hidden" animate="visible" variants={fadeUp}
                            className="text-gray-400 text-[10px] sm:text-xs md:text-sm max-w-[90%] md:max-w-xl font-light tracking-wide leading-relaxed drop-shadow-md px-2 -mt-1 md:-mt-2"
                        >
                            A collection of high-precision Photoshop activities, layer masks, and visual effects. <br className="hidden md:block" />
                            Built with modern web technologies and glassmorphic aesthetics.
                        </motion.p>

                        {/* Clean Search Trigger Button */}
                        <motion.button
                            custom={3} initial="hidden" animate="visible" variants={fadeUp}
                            onClick={() => setIsSearchOpen(true)}
                            className="mt-6 md:mt-8 flex items-center gap-2 md:gap-3 px-4 md:px-5 py-2 md:py-2.5 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors text-gray-300 text-[10px] md:text-sm shadow-[0_4px_20px_rgba(0,0,0,0.2)] hover:shadow-[0_4px_20px_rgba(139,92,246,0.15)] group"
                        >
                            <span className="text-gray-500 group-hover:text-violet-400 transition-colors"><Icons.Search /></span>
                            <span className="font-medium pr-1 md:pr-2">Search activities...</span>
                            <kbd className="hidden md:inline-flex items-center px-2 py-1 bg-black/40 border border-white/10 rounded text-[10px] font-mono text-gray-500">Ctrl K</kbd>
                        </motion.button>
                    </div>

                </div>

            </section>

            {/* --- INFINITE SLIDESHOW SECTION --- */}
            <section className="w-full relative z-10 pb-20 md:pb-32 pt-0 md:pt-0">
                <div className="absolute top-0 bottom-0 left-0 w-12 md:w-64 bg-gradient-to-r from-[#050505] to-transparent z-20 pointer-events-none" />
                <div className="absolute top-0 bottom-0 right-0 w-12 md:w-64 bg-gradient-to-l from-[#050505] to-transparent z-20 pointer-events-none" />

                <DraggableInfiniteMarquee setSelectedProject={setSelectedProject} />
            </section>

            {/* --- CLEAN GLASSMORPHISM PROJECT MODAL --- */}
            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        // Added larger padding on mobile to float the modal
                        className="fixed inset-0 z-50 flex items-center justify-center p-5 md:p-8 bg-black/60 backdrop-blur-md"
                        onClick={() => setSelectedProject(null)}
                    >
                        <motion.div
                            variants={glassModalVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            // Mobile modal rounded corners and overflow fixes
                            className="relative w-full max-w-5xl max-h-[90vh] bg-[#0a0a0a] rounded-[24px] md:rounded-[2rem] overflow-hidden flex flex-col md:flex-row shadow-[0_30px_100px_rgba(0,0,0,0.9)]"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="absolute inset-0 bg-white/[0.04] border border-white/[0.1] backdrop-blur-3xl pointer-events-none" />

                            {/* LEFT SIDE: Image Preview */}
                            <div className="relative w-full md:w-[60%] min-h-[250px] h-[35vh] md:h-auto flex items-center justify-center p-6 md:p-10 z-10 bg-black/40 shrink-0">
                                <button
                                    onClick={() => setSelectedProject(null)}
                                    className="absolute top-4 right-4 md:hidden p-2 bg-white/10 text-white rounded-full z-50 border border-white/20 backdrop-blur-md"
                                >
                                    <Icons.Close />
                                </button>

                                <motion.img
                                    layoutId={`img-${selectedProject.id}`}
                                    src={selectedProject.thumbnailUrl}
                                    className="max-h-full max-w-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] rounded-lg"
                                    alt={selectedProject.title}
                                />
                            </div>

                            {/* RIGHT SIDE: Clean Info Column */}
                            <div className="w-full md:w-[40%] flex flex-col border-t md:border-t-0 md:border-l border-white/[0.08] bg-white/[0.02] z-10 flex-1 overflow-hidden">

                                <div className="hidden md:flex justify-end p-5 absolute top-0 right-0 z-20">
                                    <button
                                        onClick={() => setSelectedProject(null)}
                                        className="p-2 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-colors"
                                    >
                                        <Icons.Close />
                                    </button>
                                </div>

                                {/* Custom scrollbar hiding class applied here */}
                                <div className="p-6 md:p-10 flex-1 flex flex-col overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">

                                    <div>
                                        <div className="mb-4">
                                            <GlassBadge icon={Icons.Info}>Project Details</GlassBadge>
                                        </div>

                                        <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight leading-tight mb-4 md:mb-6 uppercase">
                                            {selectedProject.title}
                                        </h3>

                                        <p className="text-xs md:text-sm text-gray-400 leading-relaxed font-light mb-6 md:mb-8">
                                            {selectedProject.description}
                                        </p>

                                        <div className="grid grid-cols-1 gap-3 md:gap-4 mb-6">
                                            <div className="bg-white/5 p-3 md:p-4 flex items-center gap-3 md:gap-4 rounded-xl border border-white/5 backdrop-blur-sm">
                                                <div className="p-2 bg-white/5 rounded-xl text-violet-300 border border-white/5"><Icons.Calendar /></div>
                                                <div>
                                                    <p className="text-[9px] md:text-[10px] text-gray-500 font-medium uppercase tracking-wider mb-0.5">Created</p>
                                                    <p className="text-xs md:text-sm text-gray-200">{selectedProject.date}</p>
                                                </div>
                                            </div>

                                            <div className="bg-white/5 p-3 md:p-4 flex items-center gap-3 md:gap-4 rounded-xl border border-white/5 backdrop-blur-sm">
                                                <div className="p-2 bg-white/5 rounded-xl text-pink-300 border border-white/5"><Icons.Palette /></div>
                                                <div className="w-full">
                                                    <p className="text-[9px] md:text-[10px] text-gray-500 font-medium uppercase tracking-wider mb-1 md:mb-1.5">Color Palette</p>
                                                    <div className="flex gap-1.5 md:gap-2">
                                                        {selectedProject.colors.map((color, i) => (
                                                            <div key={i} className="w-4 h-4 md:w-5 md:h-5 rounded-full border border-white/20 shadow-inner" style={{ backgroundColor: color }} />
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Conditional Render for Download Button */}
                                    <div className="mt-auto pt-4 shrink-0 pb-2 md:pb-0">
                                        {selectedProject.psdUrl ? (
                                            <a
                                                href={selectedProject.psdUrl}
                                                download
                                                className="flex items-center justify-center gap-2 md:gap-3 w-full py-3.5 md:py-4 bg-white text-black rounded-xl font-bold text-xs md:text-sm hover:bg-gray-200 transition-all active:scale-[0.98] shadow-[0_0_20px_rgba(255,255,255,0.1)]"
                                            >
                                                <Icons.Download />
                                                Download .PSD Source
                                            </a>
                                        ) : (
                                            <button
                                                disabled
                                                className="flex items-center justify-center gap-2 md:gap-3 w-full py-3.5 md:py-4 bg-white/10 text-white/40 rounded-xl font-bold text-xs md:text-sm cursor-not-allowed border border-white/5"
                                            >
                                                <Icons.Download />
                                                PSD Source Not Available
                                            </button>
                                        )}
                                    </div>

                                </div>
                            </div>

                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

        </div>
    );
}