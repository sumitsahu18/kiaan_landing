"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ChevronLeft,
    ChevronRight,
    Download,
    CheckCircle2
} from 'lucide-react';

export interface SlideItem {
    id: number;
    title: string;
    category: string;
    image: string;
}

export const deckSlides: SlideItem[] = [
    { id: 1, title: "Start Your Own AI-Powered Software Company", category: "Executive Overview", image: "/images/partnership-deck/slide-1.webp" },
    { id: 2, title: "The Business Opportunity: Own a Software Company", category: "Market Opportunity", image: "/images/partnership-deck/slide-2.webp" },
    { id: 3, title: "Why Partner With Kiaan: One Tech Partner", category: "Value Proposition", image: "/images/partnership-deck/slide-3.webp" },
    { id: 4, title: "What You Get: Complete Software Business Ecosystem", category: "Partner Deliverables", image: "/images/partnership-deck/slide-4.webp" },
    { id: 5, title: "55+ In-House Dedicated Developers", category: "Engineering Muscle", image: "/images/partnership-deck/slide-5.webp" },
    { id: 6, title: "Build Recurring Revenue: Subscription SaaS", category: "Business Model", image: "/images/partnership-deck/slide-6.webp" },
    { id: 7, title: "50+ AI Agents for Sales, Marketing & Ops", category: "AI & Automation", image: "/images/partnership-deck/slide-7.webp" },
    { id: 8, title: "Your Own Cloud Infrastructure & Hosting", category: "Cloud Architecture", image: "/images/partnership-deck/slide-8.webp" },
    { id: 9, title: "Enterprise Solutions: CRM & ERP Systems", category: "Product Portfolio", image: "/images/partnership-deck/slide-9.webp" },
    { id: 10, title: "Logistics, Fleet & Supply Chain Management", category: "Product Portfolio", image: "/images/partnership-deck/slide-10.webp" },
    { id: 11, title: "Clinical, Medical & Healthcare SaaS", category: "Product Portfolio", image: "/images/partnership-deck/slide-11.webp" },
    { id: 12, title: "Property & Real Estate Management", category: "Product Portfolio", image: "/images/partnership-deck/slide-12.webp" },
    { id: 13, title: "Retail, POS & Omni-Channel Commerce", category: "Product Portfolio", image: "/images/partnership-deck/slide-13.webp" },
    { id: 14, title: "Education, Legal & Professional Services", category: "Product Portfolio", image: "/images/partnership-deck/slide-14.webp" },
    { id: 15, title: "Hospitality, Hotel & Restaurant Solutions", category: "Product Portfolio", image: "/images/partnership-deck/slide-15.webp" },
    { id: 16, title: "Construction, Specialized & Lifestyle Software", category: "Live Demos", image: "/images/partnership-deck/slide-16.webp" },
    { id: 17, title: "Launch Your Software Business in 5 Steps", category: "Launch Roadmap", image: "/images/partnership-deck/slide-17.webp" },
    { id: 18, title: "Build Your Own Software Empire With Kiaan", category: "Founding Partner Call", image: "/images/partnership-deck/slide-18.webp" },
];

export const DeckViewer: React.FC = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const containerRef = useRef<HTMLDivElement>(null);
    const thumbStripRef = useRef<HTMLDivElement>(null);

    const totalSlides = deckSlides.length;

    const nextSlide = useCallback(() => {
        setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, [totalSlides]);

    const prevSlide = useCallback(() => {
        setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    }, [totalSlides]);

    const goToSlide = (idx: number) => {
        setCurrentSlide(idx);
    };

    // Auto-scroll active thumbnail into view
    useEffect(() => {
        if (thumbStripRef.current) {
            const activeThumb = thumbStripRef.current.children[currentSlide] as HTMLElement;
            if (activeThumb) {
                activeThumb.scrollIntoView({
                    behavior: 'smooth',
                    block: 'nearest',
                    inline: 'center'
                });
            }
        }
    }, [currentSlide]);

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight' || e.key === 'Space') {
                e.preventDefault();
                nextSlide();
            } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                prevSlide();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [nextSlide, prevSlide]);

    return (
        <div
            ref={containerRef}
            className="relative w-full max-w-full overflow-hidden"
        >
            {/* Top Bar / Clean Header */}
            <div className="w-full max-w-5xl mx-auto flex items-center justify-between gap-3 mb-3 bg-zinc-950/90 border border-white/10 rounded-xl px-4 py-2.5 backdrop-blur-md">
                {/* Left: Simple Deck Badge */}
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                        Partnership Pitch Deck
                    </span>
                    <span className="text-[11px] font-mono text-zinc-500">
                        (Slide {currentSlide + 1} of {totalSlides})
                    </span>
                </div>

                {/* Right: Download PDF Button */}
                <a
                    href="/documents/kiaan-partnership-program.pdf"
                    download="Kiaan-Technology-Global-Software-Partnership-Program.pdf"
                    className="flex items-center gap-1.5 bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-400 hover:to-amber-400 text-black px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-md shadow-yellow-500/15 cursor-pointer"
                >
                    <Download size={14} />
                    <span>Download PDF</span>
                </a>
            </div>

            {/* Main Presentation Area - Interactive Deck */}
            <div className="relative w-full max-w-5xl mx-auto bg-[#050505] rounded-2xl border border-white/10 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] group">
                {/* Exact 16:9 Aspect Ratio Container - perfectly centered */}
                <div className="relative w-full aspect-[16/9] bg-black overflow-hidden flex items-center justify-center">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentSlide}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.18, ease: "easeOut" }}
                            className="absolute inset-0 w-full h-full flex items-center justify-center select-none"
                        >
                            <Image
                                src={deckSlides[currentSlide].image}
                                alt={`Kiaan Partnership Program - Slide ${currentSlide + 1}: ${deckSlides[currentSlide].title}`}
                                fill
                                priority={currentSlide === 0}
                                sizes="(max-width: 1200px) 100vw, 1200px"
                                className="object-contain"
                            />
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Overlay Buttons (Left / Right) */}
                    <button
                        type="button"
                        onClick={prevSlide}
                        aria-label="Previous Slide"
                        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/80 hover:bg-yellow-500 text-white hover:text-black border border-white/20 hover:border-yellow-500 flex items-center justify-center transition-all duration-200 shadow-2xl backdrop-blur-md opacity-85 group-hover:opacity-100 cursor-pointer z-30 active:scale-95"
                    >
                        <ChevronLeft size={22} />
                    </button>

                    <button
                        type="button"
                        onClick={nextSlide}
                        aria-label="Next Slide"
                        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/80 hover:bg-yellow-500 text-white hover:text-black border border-white/20 hover:border-yellow-500 flex items-center justify-center transition-all duration-200 shadow-2xl backdrop-blur-md opacity-85 group-hover:opacity-100 cursor-pointer z-30 active:scale-95"
                    >
                        <ChevronRight size={22} />
                    </button>

                    {/* Slide Counter Overlay */}
                    <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 bg-black/85 backdrop-blur-md border border-white/15 px-3 py-1 rounded-full text-[10px] sm:text-xs font-mono font-bold text-yellow-400 z-30">
                        {currentSlide + 1} / {totalSlides}
                    </div>
                </div>

                {/* Thumbnail Filmstrip */}
                <div className="p-3 bg-black/95 border-t border-white/10 w-full max-w-full overflow-hidden">
                    <div
                        ref={thumbStripRef}
                        className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full w-full scrollbar-thin scrollbar-thumb-yellow-500/30 scrollbar-track-zinc-900"
                        style={{ WebkitOverflowScrolling: 'touch' }}
                    >
                        {deckSlides.map((slide, idx) => (
                            <button
                                type="button"
                                key={slide.id}
                                onClick={() => goToSlide(idx)}
                                className={`relative shrink-0 w-20 sm:w-24 aspect-[16/9] rounded-lg overflow-hidden border-2 transition-all duration-200 cursor-pointer ${
                                    currentSlide === idx
                                        ? 'border-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.5)] scale-105'
                                        : 'border-white/10 opacity-60 hover:opacity-100 hover:border-white/30'
                                }`}
                            >
                                <Image
                                    src={slide.image}
                                    alt={`Slide ${idx + 1}`}
                                    fill
                                    sizes="96px"
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-1">
                                    <span className={`text-[8.5px] font-mono font-bold ${currentSlide === idx ? 'text-yellow-400' : 'text-zinc-400'}`}>
                                        #{slide.id}
                                    </span>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom Quick Tips */}
            <div className="w-full max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3 mt-3 px-2 text-[11px] font-mono text-zinc-500">
                <div className="flex items-center gap-4">
                    <span>💡 Tip: Use Left / Right arrow keys to navigate slides</span>
                    <span className="hidden sm:inline">•</span>
                    <span className="hidden sm:inline">18 Slides with Live SaaS Demos</span>
                </div>
                <div className="text-yellow-500/80 flex items-center gap-1.5 font-semibold">
                    <CheckCircle2 size={13} />
                    <span>Official Verified Deck</span>
                </div>
            </div>
        </div>
    );
};
