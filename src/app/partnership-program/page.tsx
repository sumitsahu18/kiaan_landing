"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Rocket,
    Shield,
    Users,
    Cpu,
    Cloud,
    Globe2,
    DollarSign,
    CheckCircle2,
    ArrowRight,
    Phone,
    Mail,
    Send,
    Download,
    FileText,
    Sparkles,
    Layers,
    Building2,
    Smartphone,
    Bot,
    TrendingUp,
    Briefcase,
    Zap,
    Lock,
    ExternalLink,
    HelpCircle,
    ChevronDown,
    Check,
    MessageSquare
} from 'lucide-react';
import emailjs from '@emailjs/browser';
import { Reveal } from '@/components/Reveal';
import { Button } from '@/components/Button';
import { DeckViewer } from '@/components/partnership/DeckViewer';

const EMAILJS_SERVICE_ID = 'service_opc05wm';
const EMAILJS_TEMPLATE_ID = 'template_jpwu4pp';
const EMAILJS_PUBLIC_KEY = 'zXyGNtU81gEw6BmhH';

interface PartnerInquiryForm {
    name: string;
    company: string;
    email: string;
    phone: string;
    country: string;
    partnerType: string;
    budget: string;
    message: string;
}

export default function PartnershipProgramPage() {
    const [formData, setFormData] = useState<PartnerInquiryForm>({
        name: '',
        company: '',
        email: '',
        phone: '',
        country: '',
        partnerType: 'Founding Partner ($5,000)',
        budget: '$5,000 - $10,000',
        message: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [submitError, setSubmitError] = useState('');
    const [activeFaq, setActiveFaq] = useState<number | null>(null);

    const handleInputChange = (field: keyof PartnerInquiryForm, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitError('');

        try {
            await emailjs.send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                {
                    name: formData.name || 'N/A',
                    company: formData.company || 'N/A',
                    email: formData.email || 'N/A',
                    contact_number: formData.phone || 'N/A',
                    contact_method: 'Phone / Email',
                    project_type: `Partner Application: ${formData.partnerType}`,
                    industry: 'Global Software Partner Program',
                    features: `Country/Market: ${formData.country || 'N/A'}, Budget: ${formData.budget}`,
                    vision: formData.message || 'N/A',
                    budget: formData.budget,
                    timeline: 'Immediate',
                    submitted_at: new Date().toLocaleString(),
                    message: [
                        `Name: ${formData.name}`,
                        `Company: ${formData.company}`,
                        `Email: ${formData.email}`,
                        `Phone: ${formData.phone}`,
                        `Country / Target Market: ${formData.country}`,
                        `Partner Type: ${formData.partnerType}`,
                        `Budget Bracket: ${formData.budget}`,
                        `Inquiry Message: ${formData.message}`
                    ].join('\n')
                },
                EMAILJS_PUBLIC_KEY
            );

            setSubmitSuccess(true);
            setFormData({
                name: '',
                company: '',
                email: '',
                phone: '',
                country: '',
                partnerType: 'Founding Partner ($5,000)',
                budget: '$5,000 - $10,000',
                message: ''
            });
        } catch (err: any) {
            console.error('Email send failed:', err);
            setSubmitError('Unable to send application online. Please connect directly via WhatsApp or Phone at +91 9752100980.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const partnerDeliverables = [
        {
            icon: Shield,
            title: "White-Label Software",
            subtitle: "Sell Under Your Own Brand",
            description: "Complete brand freedom. Deploy 40+ SaaS platforms, ERPs, and mobile apps with your custom logo, brand identity, client domain, and customized pricing."
        },
        {
            icon: Layers,
            title: "Ready-to-Use SaaS Solutions",
            subtitle: "100+ Pre-Engineered Products",
            description: "Immediate market readiness across 12+ industries including Healthcare, Real Estate, Logistics, HR, CRM, Billing, Education, and Field Services."
        },
        {
            icon: Users,
            title: "55+ In-House Senior Developers",
            subtitle: "Your Dedicated Tech Team",
            description: "Zero payroll overhead. Full access to senior frontend, backend, mobile app, and DevOps engineers to handle client customizations and 24/7 technical stability."
        },
        {
            icon: Sparkles,
            title: "Software Demos & Product Catalog",
            subtitle: "Complete Sales Enablement",
            description: "Access 75+ live interactive product demos, pitch presentations, feature catalogs, and sales collateral to close high-ticket deals effortlessly."
        },
        {
            icon: TrendingUp,
            title: "Sales & Marketing Support",
            subtitle: "Go-To-Market Enablement",
            description: "Receive client proposal templates, pricing calculators, contract frameworks, and targeted lead generation blueprints tailored for the USA, UK, and UAE."
        },
        {
            icon: Cpu,
            title: "Custom CRM, ERP & Mobile Apps",
            subtitle: "Full-Stack Custom Engineering",
            description: "When enterprise clients need bespoke software architectures, our engineering wing builds, tests, and deploys scalable web and mobile solutions under your name."
        },
        {
            icon: Bot,
            title: "50+ AI Agents & Automation",
            subtitle: "Next-Gen AI Business Solutions",
            description: "Equip businesses with autonomous AI sales assistants, customer care agents, invoice processing OCR, and workflow automations running 24/7."
        },
        {
            icon: Cloud,
            title: "Cloud Infrastructure Setup",
            subtitle: "AWS, GCP & Enterprise VPS",
            description: "Complete hosting and server architecture guidance, SSL certificates, database clustering, multi-tenant SaaS provisioning, and ongoing maintenance."
        }
    ];

    const launchSteps = [
        {
            step: "01",
            title: "Choose Your Partnership Plan",
            desc: "Select the Founding Partner tier, regional reseller package, or country-level exclusive rights based on your business horizon."
        },
        {
            step: "02",
            title: "Complete Registration & Agreement",
            desc: "Finalize partner documentation, define white-label rights, territorial coverage, and commercial revenue-sharing terms."
        },
        {
            step: "03",
            title: "Set Up Your Brand & Technology",
            desc: "We configure your branded portal, website, software demo catalog, domain setup, and cloud hosting environment."
        },
        {
            step: "04",
            title: "Receive Product Demos & Training",
            desc: "Get deep-dive sales walkthroughs, product feature playbooks, live demo credentials, and client proposal templates."
        },
        {
            step: "05",
            title: "Start Selling & Build Recurring MRR",
            desc: "Generate local and international clients, close software contracts, and collect recurring SaaS subscription revenue while Kiaan powers the backend."
        }
    ];

    const faqs = [
        {
            q: "Do I need technical skills or a software engineering background?",
            a: "No technical experience is required. Kiaan Technology acts as your complete dedicated technology division (55+ in-house developers, QA, DevOps, and cloud architects). You focus entirely on sales, business development, and client relationships; we handle all code, hosting, maintenance, and bug fixes."
        },
        {
            q: "What is included in the $5,000 Founding Partner Launch Offer?",
            a: "The $5,000 launch offer is a limited-time opportunity that provides you with ready-to-sell software licenses, white-label branding setup, access to 40+ SaaS platforms and 50+ AI agents, live client demos, marketing collateral, and dedicated technical backing from Kiaan Technology Pvt. Ltd."
        },
        {
            q: "Can I sell these software products internationally (USA, UK, UAE)?",
            a: "Yes! The program is engineered for global scale. You can sell to businesses across the USA, UK, UAE, Europe, India, and worldwide with full multi-currency and cloud hosting readiness."
        },
        {
            q: "How does the revenue model work?",
            a: "You can charge your clients monthly SaaS subscriptions, annual enterprise licenses, upfront setup fees, custom customization charges, and ongoing maintenance retainers. You keep the majority of the revenue generated."
        },
        {
            q: "Can clients know that Kiaan Technology is the technology provider?",
            a: "All software and SaaS platforms can be completely white-labeled under your brand name, domain, and logos. Kiaan Technology remains invisible as your silent backend engineering partner."
        }
    ];

    return (
        <main className="min-h-screen bg-black text-white selection:bg-yellow-500 selection:text-black relative pt-16 sm:pt-18 lg:pt-20 pb-20 overflow-x-hidden">
            {/* Ambient Lighting Gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-[radial-gradient(ellipse_at_top,_rgba(234,179,8,0.14)_0%,_transparent_70%)] pointer-events-none z-0" />
            <div className="absolute top-[30%] -left-48 w-80 h-80 bg-yellow-500/5 blur-[150px] rounded-full pointer-events-none" />
            <div className="absolute top-[60%] -right-48 w-80 h-80 bg-amber-500/5 blur-[150px] rounded-full pointer-events-none" />

            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* ── 1. HERO SECTION (Compact & Centered) ── */}
                <div className="text-center max-w-4xl mx-auto pt-2 pb-8 sm:pb-10">
                    {/* Badge */}
                    <Reveal width="100%">
                        <div className="inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/30 px-3.5 py-1 rounded-full mb-3 sm:mb-4 backdrop-blur-md">
                            <Globe2 className="text-yellow-500 animate-pulse" size={13} />
                            <span className="text-[9.5px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-yellow-400">
                                Global Software Partner Program • USA • UK • UAE
                            </span>
                        </div>
                    </Reveal>

                    {/* Main Headline */}
                    <Reveal delay={0.1} width="100%">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display uppercase tracking-tight leading-[1.1] text-white mb-3 sm:mb-4">
                            Start Your Own <br />
                            <span className="bg-gradient-to-r from-yellow-400 via-yellow-200 to-amber-500 bg-clip-text text-transparent">
                                AI-Powered Software Company
                            </span>
                        </h1>
                    </Reveal>

                    {/* Subheadline Tagline */}
                    <Reveal delay={0.2} width="100%">
                        <div className="inline-block bg-white/5 border border-white/10 px-4 sm:px-5 py-1.5 rounded-xl mb-4 sm:mb-5">
                            <span className="text-sm sm:text-base md:text-xl font-display uppercase tracking-wider text-yellow-400 font-bold">
                                Your Brand. Your Clients. Our Technology.
                            </span>
                        </div>
                    </Reveal>

                    {/* Description Paragraph */}
                    <Reveal delay={0.3} width="100%">
                        <p className="text-zinc-300 text-xs sm:text-sm md:text-base font-normal max-w-2xl mx-auto leading-relaxed mb-6 sm:mb-8">
                            Launch your own profitable software enterprise in the <strong>USA, UK, UAE & worldwide</strong> with ready-to-sell software, 40+ SaaS products, 50+ AI automation agents, and dedicated technical development backing from <strong>Kiaan Technology</strong>.
                        </p>
                    </Reveal>

                    {/* Hero CTAs */}
                    <Reveal delay={0.4} width="100%">
                        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
                            <a
                                href="#deck-presentation"
                                className="bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-500 text-black px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-md shadow-yellow-500/25 hover:shadow-lg hover:shadow-yellow-500/40 hover:scale-[1.02] active:scale-95 flex items-center gap-1.5 cursor-pointer"
                            >
                                <Rocket size={15} />
                                <span>Explore Pitch Deck (18 Slides)</span>
                            </a>

                            <a
                                href="#founding-offer"
                                className="bg-zinc-900/90 hover:bg-zinc-800 text-yellow-400 border border-yellow-500/40 hover:border-yellow-500 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 backdrop-blur-md flex items-center gap-1.5 cursor-pointer"
                            >
                                <DollarSign size={15} />
                                <span>$5,000 Founding Offer</span>
                            </a>

                            <a
                                href="https://wa.me/919752100980?text=Hi%20Kiaan%20Technology,%20I%20am%20interested%20in%20the%20Global%20Software%20Partner%20Program"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/30 hover:border-emerald-500 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 flex items-center gap-1.5 cursor-pointer"
                            >
                                <MessageSquare size={15} />
                                <span>WhatsApp: +91 9752100980</span>
                            </a>
                        </div>
                    </Reveal>
                </div>

                {/* ── 2. KEY STATS BANNER ── */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-2.5 sm:gap-3.5 mb-14 sm:mb-16">
                    {[
                        { count: "100+", label: "Ready Software Solutions", desc: "Enterprise & Industry Ready" },
                        { count: "40+", label: "SaaS Products", desc: "Monthly Recurring Revenue" },
                        { count: "55+", label: "In-House Developers", desc: "Dedicated Engineering Team" },
                        { count: "50+", label: "AI Agents", desc: "Sales, Ops & Automation" },
                        { count: "Global", label: "Worldwide Markets", desc: "USA, UK, UAE & Beyond" }
                    ].map((stat, idx) => (
                        <Reveal key={stat.label} delay={idx * 0.08} width="100%">
                            <div className="bg-gradient-to-b from-zinc-900/90 to-zinc-950/90 border border-white/10 hover:border-yellow-500/40 rounded-xl p-3.5 sm:p-4 text-center transition-all duration-300 group hover:-translate-y-1 shadow-md h-full">
                                <div className="text-xl sm:text-2xl lg:text-3xl font-display text-yellow-400 font-bold mb-0.5 group-hover:scale-105 transition-transform">
                                    {stat.count}
                                </div>
                                <div className="text-xs sm:text-[13px] font-bold uppercase tracking-wider text-white mb-0.5">
                                    {stat.label}
                                </div>
                                <div className="text-[9.5px] font-mono text-zinc-500">
                                    {stat.desc}
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>

                {/* ── 3. INTERACTIVE PITCH DECK & PDF SHOWCASE ── */}
                <section id="deck-presentation" className="scroll-mt-28 mb-24 w-full">
                    <div className="text-center max-w-3xl mx-auto mb-8">
                        <Reveal width="100%">
                            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-yellow-400 bg-yellow-500/10 px-3.5 py-1.5 rounded-full border border-yellow-500/20 mb-3">
                                <FileText size={13} />
                                <span>Official Business Presentation</span>
                            </div>
                        </Reveal>
                        <Reveal delay={0.1} width="100%">
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display uppercase tracking-tight text-white mb-3">
                                Kiaan Partner Program <span className="text-yellow-500">Pitch Deck</span>
                            </h2>
                        </Reveal>
                        <Reveal delay={0.2} width="100%">
                            <p className="text-zinc-400 text-xs sm:text-sm md:text-base font-normal max-w-2xl mx-auto">
                                Flip through all 18 slides of our official program deck. Explore our live SaaS demos, cloud architecture, and business expansion model.
                            </p>
                        </Reveal>
                    </div>

                    <Reveal delay={0.2} width="100%">
                        <div className="w-full">
                            <DeckViewer />
                        </div>
                    </Reveal>
                </section>

                {/* ── 4. WHAT YOU GET AS A PARTNER (8 CORE PILLARS) ── */}
                <section className="mb-24 w-full">
                    <div className="text-center max-w-3xl mx-auto mb-12">
                        <Reveal width="100%">
                            <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-yellow-400 block mb-2">
                                WHAT YOU GET AS A PARTNER
                            </span>
                        </Reveal>
                        <Reveal delay={0.1} width="100%">
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display uppercase tracking-tight text-white mb-4">
                                A Complete <span className="text-yellow-500">Software Business Ecosystem</span>
                            </h2>
                        </Reveal>
                        <Reveal delay={0.2} width="100%">
                            <p className="text-zinc-400 text-xs sm:text-sm md:text-base">
                                Everything you need to market, sell, and support enterprise-grade software products without the $200,000+ cost of setting up a technical infrastructure.
                            </p>
                        </Reveal>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                        {partnerDeliverables.map((item, idx) => {
                            const IconComponent = item.icon;
                            return (
                                <Reveal key={item.title} delay={idx * 0.05} width="100%">
                                    <div className="h-full bg-zinc-950/80 border border-white/10 hover:border-yellow-500/50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(234,179,8,0.1)] flex flex-col justify-between group">
                                        <div>
                                            <div className="w-12 h-12 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-yellow-500 group-hover:text-black transition-all duration-300">
                                                <IconComponent size={24} />
                                            </div>
                                            <div className="text-[11px] font-mono uppercase tracking-wider text-yellow-500/90 mb-1">
                                                {item.subtitle}
                                            </div>
                                            <h3 className="text-lg font-bold uppercase tracking-tight text-white mb-3">
                                                {item.title}
                                            </h3>
                                            <p className="text-xs text-zinc-400 leading-relaxed">
                                                {item.description}
                                            </p>
                                        </div>
                                        <div className="pt-4 mt-4 border-t border-white/5 flex items-center gap-1.5 text-[11px] font-mono text-zinc-500 group-hover:text-yellow-400 transition-colors">
                                            <CheckCircle2 size={13} className="text-yellow-500" />
                                            <span>Full Partner Access</span>
                                        </div>
                                    </div>
                                </Reveal>
                            );
                        })}
                    </div>
                </section>

                {/* ── 5. FOUNDING PARTNER LAUNCH OFFER CARD ── */}
                <section id="founding-offer" className="scroll-mt-28 mb-24 w-full">
                    <Reveal width="100%">
                        <div className="relative rounded-3xl overflow-hidden border-2 border-yellow-500/50 bg-gradient-to-b from-[#181503] via-[#0d0d09] to-black p-8 sm:p-12 lg:p-16 shadow-[0_0_60px_rgba(234,179,8,0.18)]">
                            {/* Decorative Glow */}
                            <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/10 blur-[130px] rounded-full pointer-events-none" />
                            <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500/10 blur-[120px] rounded-full pointer-events-none" />

                            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                                {/* Left Column: Offer Details */}
                                <div className="lg:col-span-7 space-y-6">
                                    <div className="inline-flex items-center gap-2 bg-yellow-500 text-black px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
                                        <Sparkles size={14} />
                                        <span>Limited-Time Founding Partner Opportunity</span>
                                    </div>

                                    <h2 className="text-3xl sm:text-5xl font-display uppercase tracking-tight text-white leading-tight">
                                        Founding Partner <br />
                                        <span className="text-yellow-400">Launch Offer</span>
                                    </h2>

                                    <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                                        Start your software company with complete technology support from <strong>Kiaan Technology Pvt. Ltd.</strong> Access ready-to-sell software licenses, private brand setup, client demo environments, and dedicated engineering backing.
                                    </p>

                                    {/* Highlights list */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                                        {[
                                            "White-label branding for your company",
                                            "100+ Ready-to-sell software platforms",
                                            "40+ Turnkey SaaS subscriptions",
                                            "50+ Autonomous AI business agents",
                                            "55+ Dedicated in-house developers",
                                            "USA, UK & UAE market selling rights",
                                            "75+ Interactive live client demos",
                                            "Direct VIP technical account manager"
                                        ].map((highlight) => (
                                            <div key={highlight} className="flex items-center gap-2 text-xs text-zinc-200">
                                                <CheckCircle2 size={15} className="text-yellow-400 shrink-0" />
                                                <span>{highlight}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="pt-2 text-[11px] font-mono text-zinc-500">
                                        * Additional services and commercial terms apply based on jurisdiction and customized scope.
                                    </div>
                                </div>

                                {/* Right Column: Pricing Box */}
                                <div className="lg:col-span-5">
                                    <div className="bg-black/80 border border-yellow-500/40 rounded-2xl p-8 text-center backdrop-blur-xl relative overflow-hidden shadow-2xl">
                                        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-500" />

                                        <span className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-400 block mb-2">
                                            Founding Partner Investment
                                        </span>

                                        <div className="flex items-center justify-center gap-1 mb-2">
                                            <span className="text-5xl sm:text-6xl font-display font-bold text-yellow-400">
                                                $5,000
                                            </span>
                                            <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider self-end mb-2">
                                                / One-Time
                                            </span>
                                        </div>

                                        <p className="text-xs text-zinc-400 font-mono mb-6">
                                            Launch your branded software company in days instead of years.
                                        </p>

                                        <div className="space-y-3">
                                            <a
                                                href="#application-form"
                                                className="w-full block bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-400 hover:to-amber-400 text-black py-3.5 px-6 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 shadow-lg shadow-yellow-500/20 active:scale-95 cursor-pointer"
                                            >
                                                Apply for Founding Partner Spot
                                            </a>

                                            <a
                                                href="tel:+919752100980"
                                                className="w-full flex items-center justify-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-white border border-white/10 py-3 px-6 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                                            >
                                                <Phone size={14} className="text-yellow-400" />
                                                <span>Direct Call: +91 9752100980</span>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Reveal>
                </section>

                {/* ── 6. COMPARISON: BUILDING ALONE VS KIAAN PARTNER MODEL ── */}
                <section className="mb-24 w-full">
                    <div className="text-center max-w-3xl mx-auto mb-12">
                        <Reveal width="100%">
                            <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-yellow-400 block mb-2">
                                BUILD YOUR BRAND. SELL WORLDWIDE. GROW YOUR BUSINESS.
                            </span>
                        </Reveal>
                        <Reveal delay={0.1} width="100%">
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display uppercase tracking-tight text-white mb-4">
                                Why Partner With <span className="text-yellow-500">Kiaan Technology?</span>
                            </h2>
                        </Reveal>
                        <Reveal delay={0.2} width="100%">
                            <p className="text-zinc-400 text-xs sm:text-sm md:text-base">
                                No need to hire your own development team. You focus on customers, sales, and branding. We support the technology.
                            </p>
                        </Reveal>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Traditional Route */}
                        <Reveal delay={0.1} width="100%">
                            <div className="bg-red-950/10 border border-red-500/20 rounded-2xl p-6 sm:p-8 h-full">
                                <div className="text-red-400 font-mono text-xs font-bold uppercase tracking-widest mb-3 flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-red-500" />
                                    <span>Traditional Way: Building From Scratch</span>
                                </div>
                                <h3 className="text-xl font-bold uppercase tracking-tight text-white mb-5">
                                    High Cost, Slow Execution & Heavy Risk
                                </h3>

                                <ul className="space-y-3.5 text-xs text-zinc-400">
                                    {[
                                        "Requires hiring 5-10 senior developers ($150,000+ annual payroll)",
                                        "12-18 months of product development before your first sale",
                                        "Constant developer turnover, recruitment delays, and training headaches",
                                        "High risk of code architecture bugs, scalability failures, and downtime",
                                        "Cloud DevOps, security patching, and server costs borne solely by you",
                                        "No pre-built sales decks, client demos, or market collateral"
                                    ].map((pt) => (
                                        <li key={pt} className="flex items-start gap-2.5">
                                            <span className="text-red-400 font-bold shrink-0">✕</span>
                                            <span>{pt}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </Reveal>

                        {/* Kiaan Partner Route */}
                        <Reveal delay={0.2} width="100%">
                            <div className="bg-yellow-500/5 border border-yellow-500/40 rounded-2xl p-6 sm:p-8 h-full relative overflow-hidden shadow-[0_0_40px_rgba(234,179,8,0.08)]">
                                <div className="text-yellow-400 font-mono text-xs font-bold uppercase tracking-widest mb-3 flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
                                    <span>Kiaan Partnership Program</span>
                                </div>
                                <h3 className="text-xl font-bold uppercase tracking-tight text-white mb-5">
                                    Immediate Market Launch & Recurring Growth
                                </h3>

                                <ul className="space-y-3.5 text-xs text-zinc-300">
                                    {[
                                        "Instant access to 55+ in-house engineers with ZERO developer payroll",
                                        "Day 1 readiness with 100+ proven software products & 40+ SaaS platforms",
                                        "Focus 100% on closing clients, business relationships, and local brand presence",
                                        "Complete white-label rights: your brand, your domain, your pricing retainers",
                                        "Built-in 50+ AI automation agents to upsell cutting-edge AI services",
                                        "75+ live interactive demo URLs ready to showcase in customer presentations"
                                    ].map((pt) => (
                                        <li key={pt} className="flex items-start gap-2.5">
                                            <CheckCircle2 size={16} className="text-yellow-400 shrink-0 mt-0.5" />
                                            <span>{pt}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </Reveal>
                    </div>
                </section>

                {/* ── 7. 5-STEP LAUNCH ROADMAP ── */}
                <section className="mb-24 w-full">
                    <div className="text-center max-w-3xl mx-auto mb-12">
                        <Reveal width="100%">
                            <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-yellow-400 block mb-2">
                                STEP-BY-STEP ROADMAP
                            </span>
                        </Reveal>
                        <Reveal delay={0.1} width="100%">
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display uppercase tracking-tight text-white mb-4">
                                Launch Your Software Business <br />
                                <span className="text-yellow-500">In 5 Simple Steps</span>
                            </h2>
                        </Reveal>
                        <Reveal delay={0.2} width="100%">
                            <p className="text-zinc-400 text-xs sm:text-sm md:text-base">
                                Start Small. Build Your Customer Base. Scale Globally.
                            </p>
                        </Reveal>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                        {launchSteps.map((step, idx) => (
                            <Reveal key={step.step} delay={idx * 0.08} width="100%">
                                <div className="bg-zinc-950/80 border border-white/10 hover:border-yellow-500/50 rounded-2xl p-5 h-full flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1">
                                    <div>
                                        <div className="text-3xl font-display font-bold text-yellow-500/40 group-hover:text-yellow-400 transition-colors mb-3">
                                            {step.step}
                                        </div>
                                        <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-2">
                                            {step.title}
                                        </h3>
                                        <p className="text-xs text-zinc-400 leading-relaxed">
                                            {step.desc}
                                        </p>
                                    </div>
                                    <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-zinc-500">
                                        <span>Phase {idx + 1}</span>
                                        <ArrowRight size={12} className="text-yellow-500 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </section>

                {/* ── 8. APPLICATION FORM & DIRECT VIP CONTACT ── */}
                <section id="application-form" className="scroll-mt-28 mb-24 w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* Left Info Column */}
                        <div className="lg:col-span-5 space-y-6">
                            <Reveal width="100%">
                                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-yellow-400 bg-yellow-500/10 px-3.5 py-1.5 rounded-full border border-yellow-500/20">
                                    <Rocket size={13} />
                                    <span>Fast-Track Onboarding</span>
                                </div>
                            </Reveal>

                            <Reveal delay={0.1} width="100%">
                                <h2 className="text-3xl sm:text-4xl md:text-5xl font-display uppercase tracking-tight text-white">
                                    Become a Kiaan <br />
                                    <span className="text-yellow-500">Technology Partner</span> Today!
                                </h2>
                            </Reveal>

                            <Reveal delay={0.2} width="100%">
                                <p className="text-zinc-300 text-sm leading-relaxed">
                                    Submit your partnership application or reach out directly to our leadership team. We review all applications within 24 hours to schedule an executive strategy session.
                                </p>
                            </Reveal>

                            {/* Direct Contact Card */}
                            <Reveal delay={0.3} width="100%">
                                <div className="bg-zinc-950/90 border border-white/10 rounded-2xl p-6 space-y-4">
                                    <div className="text-xs font-mono uppercase tracking-widest text-yellow-400 font-bold">
                                        Direct Executive Contact
                                    </div>

                                    <div className="space-y-3">
                                        <a
                                            href="tel:+919752100980"
                                            className="flex items-center gap-3 text-zinc-300 hover:text-white transition-colors group"
                                        >
                                            <div className="w-10 h-10 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 flex items-center justify-center group-hover:bg-yellow-500 group-hover:text-black transition-colors">
                                                <Phone size={18} />
                                            </div>
                                            <div>
                                                <div className="text-[10px] font-mono text-zinc-500 uppercase">Direct Phone / WhatsApp</div>
                                                <div className="text-sm font-bold font-mono text-white">+91 9752100980</div>
                                            </div>
                                        </a>

                                        <a
                                            href="mailto:contact@kiaantechnology.com"
                                            className="flex items-center gap-3 text-zinc-300 hover:text-white transition-colors group"
                                        >
                                            <div className="w-10 h-10 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 flex items-center justify-center group-hover:bg-yellow-500 group-hover:text-black transition-colors">
                                                <Mail size={18} />
                                            </div>
                                            <div>
                                                <div className="text-[10px] font-mono text-zinc-500 uppercase">Official Email</div>
                                                <div className="text-sm font-bold font-mono text-white">contact@kiaantechnology.com</div>
                                            </div>
                                        </a>

                                        <a
                                            href="https://www.kiaantechnology.com"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-3 text-zinc-300 hover:text-white transition-colors group"
                                        >
                                            <div className="w-10 h-10 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 flex items-center justify-center group-hover:bg-yellow-500 group-hover:text-black transition-colors">
                                                <Globe2 size={18} />
                                            </div>
                                            <div>
                                                <div className="text-[10px] font-mono text-zinc-500 uppercase">Official Portal</div>
                                                <div className="text-sm font-bold font-mono text-white">www.kiaantechnology.com</div>
                                            </div>
                                        </a>

                                        <div className="flex items-center gap-3 pt-2 text-zinc-400">
                                            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-zinc-400 flex items-center justify-center">
                                                <Building2 size={18} />
                                            </div>
                                            <div>
                                                <div className="text-[10px] font-mono text-zinc-500 uppercase">Registered Entity</div>
                                                <div className="text-xs font-semibold text-zinc-300">Kiaan Technology Pvt. Ltd.</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Reveal>
                        </div>

                        {/* Right Form Column */}
                        <div className="lg:col-span-7">
                            <Reveal delay={0.2} width="100%">
                                <div className="bg-zinc-950/90 border border-yellow-500/30 rounded-3xl p-6 sm:p-10 backdrop-blur-xl relative shadow-2xl">
                                    <div className="mb-6">
                                        <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-white mb-1">
                                            Partnership Application Form
                                        </h3>
                                        <p className="text-xs text-zinc-400">
                                            Fill in your details below to reserve your founding territory or partner tier.
                                        </p>
                                    </div>

                                    {submitSuccess ? (
                                        <div className="bg-emerald-950/30 border border-emerald-500/50 rounded-2xl p-8 text-center space-y-4">
                                            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                                                <CheckCircle2 size={36} />
                                            </div>
                                            <h4 className="text-2xl font-display uppercase tracking-wide text-white">
                                                Application Received!
                                            </h4>
                                            <p className="text-xs text-zinc-300 max-w-md mx-auto leading-relaxed">
                                                Thank you for applying to the Kiaan Global Software Partner Program. Our strategic partnership director will contact you within 24 hours.
                                            </p>
                                            <button
                                                type="button"
                                                onClick={() => setSubmitSuccess(false)}
                                                className="bg-yellow-500 text-black text-xs font-bold uppercase tracking-wider px-6 py-2.5 rounded-lg hover:bg-yellow-400 transition-colors cursor-pointer"
                                            >
                                                Submit Another Inquiry
                                            </button>
                                        </div>
                                    ) : (
                                        <form onSubmit={handleSubmit} className="space-y-4">
                                            {submitError && (
                                                <div className="bg-red-950/30 border border-red-500/50 rounded-xl p-3 text-xs text-red-300">
                                                    {submitError}
                                                </div>
                                            )}

                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-[11px] font-mono text-zinc-400 uppercase tracking-wider mb-1.5">
                                                        Full Name *
                                                    </label>
                                                    <input
                                                        type="text"
                                                        required
                                                        placeholder="e.g. John Doe"
                                                        value={formData.name}
                                                        onChange={(e) => handleInputChange('name', e.target.value)}
                                                        className="w-full bg-black/60 border border-white/10 focus:border-yellow-500 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors"
                                                    />
                                                </div>

                                                <div>
                                                    <label className="block text-[11px] font-mono text-zinc-400 uppercase tracking-wider mb-1.5">
                                                        Company / Brand Name
                                                    </label>
                                                    <input
                                                        type="text"
                                                        placeholder="Your company or prospective brand"
                                                        value={formData.company}
                                                        onChange={(e) => handleInputChange('company', e.target.value)}
                                                        className="w-full bg-black/60 border border-white/10 focus:border-yellow-500 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors"
                                                    />
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-[11px] font-mono text-zinc-400 uppercase tracking-wider mb-1.5">
                                                        Business Email *
                                                    </label>
                                                    <input
                                                        type="email"
                                                        required
                                                        placeholder="john@yourdomain.com"
                                                        value={formData.email}
                                                        onChange={(e) => handleInputChange('email', e.target.value)}
                                                        className="w-full bg-black/60 border border-white/10 focus:border-yellow-500 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors"
                                                    />
                                                </div>

                                                <div>
                                                    <label className="block text-[11px] font-mono text-zinc-400 uppercase tracking-wider mb-1.5">
                                                        Phone / WhatsApp (With Country Code) *
                                                    </label>
                                                    <input
                                                        type="tel"
                                                        required
                                                        placeholder="+1 (555) 000-0000"
                                                        value={formData.phone}
                                                        onChange={(e) => handleInputChange('phone', e.target.value)}
                                                        className="w-full bg-black/60 border border-white/10 focus:border-yellow-500 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors"
                                                    />
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-[11px] font-mono text-zinc-400 uppercase tracking-wider mb-1.5">
                                                        Country / Target Market *
                                                    </label>
                                                    <input
                                                        type="text"
                                                        required
                                                        placeholder="e.g. USA, UK, UAE, Australia"
                                                        value={formData.country}
                                                        onChange={(e) => handleInputChange('country', e.target.value)}
                                                        className="w-full bg-black/60 border border-white/10 focus:border-yellow-500 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors"
                                                    />
                                                </div>

                                                <div>
                                                    <label className="block text-[11px] font-mono text-zinc-400 uppercase tracking-wider mb-1.5">
                                                        Partner Program Tier
                                                    </label>
                                                    <select
                                                        value={formData.partnerType}
                                                        onChange={(e) => handleInputChange('partnerType', e.target.value)}
                                                        className="w-full bg-black/60 border border-white/10 focus:border-yellow-500 rounded-xl px-4 py-3 text-sm text-white outline-none transition-colors cursor-pointer"
                                                    >
                                                        <option value="Founding Partner ($5,000)">Founding Partner Launch Tier ($5,000)</option>
                                                        <option value="White-Label Reseller">White-Label SaaS Reseller</option>
                                                        <option value="Country-Level Exclusive Partner">Country-Level Exclusive Partner</option>
                                                        <option value="Agency Tech Division Partner">Agency Tech Division Partner</option>
                                                    </select>
                                                </div>
                                            </div>

                                            <div>
                                                <label className="block text-[11px] font-mono text-zinc-400 uppercase tracking-wider mb-1.5">
                                                    Your Business Vision & Client Pipeline
                                                </label>
                                                <textarea
                                                    rows={3}
                                                    placeholder="Tell us about your target clients, existing network, or goals for starting your software company..."
                                                    value={formData.message}
                                                    onChange={(e) => handleInputChange('message', e.target.value)}
                                                    className="w-full bg-black/60 border border-white/10 focus:border-yellow-500 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors resize-none"
                                                />
                                            </div>

                                            <button
                                                type="submit"
                                                disabled={isSubmitting}
                                                className="w-full bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-500 hover:from-yellow-400 hover:to-amber-400 text-black py-4 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 shadow-xl shadow-yellow-500/20 active:scale-95 disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
                                            >
                                                {isSubmitting ? (
                                                    <span>Sending Application...</span>
                                                ) : (
                                                    <>
                                                        <Send size={15} />
                                                        <span>Submit Partner Application</span>
                                                    </>
                                                )}
                                            </button>

                                            <div className="text-[10px] font-mono text-zinc-500 text-center">
                                                🔒 Your information is confidential and will only be used for partner communication by Kiaan Technology Pvt. Ltd.
                                            </div>
                                        </form>
                                    )}
                                </div>
                            </Reveal>
                        </div>
                    </div>
                </section>

                {/* ── 9. FREQUENTLY ASKED QUESTIONS ── */}
                <section className="mb-20 max-w-4xl mx-auto w-full">
                    <div className="text-center mb-10">
                        <Reveal width="100%">
                            <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-yellow-400 block mb-2">
                                PARTNERSHIP CLARITY
                            </span>
                        </Reveal>
                        <Reveal delay={0.1} width="100%">
                            <h2 className="text-2xl sm:text-4xl font-display uppercase tracking-tight text-white">
                                Frequently Asked <span className="text-yellow-500">Questions</span>
                            </h2>
                        </Reveal>
                    </div>

                    <div className="space-y-3">
                        {faqs.map((faq, idx) => (
                            <Reveal key={faq.q} delay={idx * 0.05} width="100%">
                                <div className="bg-zinc-950/80 border border-white/10 rounded-2xl overflow-hidden transition-colors hover:border-white/20">
                                    <button
                                        type="button"
                                        onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                                        className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                                    >
                                        <span className="text-sm sm:text-base font-bold text-white uppercase tracking-wide">
                                            {faq.q}
                                        </span>
                                        <ChevronDown
                                            size={18}
                                            className={`text-yellow-500 shrink-0 transition-transform duration-300 ${
                                                activeFaq === idx ? 'rotate-180' : ''
                                            }`}
                                        />
                                    </button>
                                    <AnimatePresence>
                                        {activeFaq === idx && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.2 }}
                                                className="overflow-hidden"
                                            >
                                                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-zinc-400 leading-relaxed border-t border-white/5">
                                                    {faq.a}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </section>

                {/* ── 10. BOTTOM EMPIRE CLOSING BANNER ── */}
                <Reveal width="100%">
                    <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 p-8 sm:p-12 text-center shadow-2xl w-full">
                        <div className="max-w-3xl mx-auto space-y-5">
                            <span className="text-xs font-mono font-bold uppercase tracking-[0.3em] text-yellow-400">
                                BUILD YOUR OWN SOFTWARE EMPIRE
                            </span>
                            <h2 className="text-3xl sm:text-5xl font-display uppercase tracking-tight text-white leading-tight">
                                You don't need to build everything from scratch. <br />
                                <span className="text-yellow-500">You need the right technology partner.</span>
                            </h2>
                            <p className="text-xs sm:text-sm text-zinc-400 max-w-xl mx-auto">
                                Focus on your brand, your clients, and closing high-margin software contracts. Kiaan Technology provides the power, the products, and the people.
                            </p>
                            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
                                <a
                                    href="#application-form"
                                    className="bg-yellow-500 hover:bg-yellow-400 text-black px-8 py-3.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 shadow-lg shadow-yellow-500/20 cursor-pointer"
                                >
                                    Claim Founding Partner Access
                                </a>
                                <a
                                    href="https://wa.me/919752100980?text=Hi%20Kiaan%20Technology,%20I%20am%20interested%20in%20becoming%20a%20partner"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-zinc-800 hover:bg-zinc-700 text-white px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors cursor-pointer"
                                >
                                    Chat on WhatsApp
                                </a>
                            </div>
                        </div>
                    </div>
                </Reveal>

            </div>
        </main>
    );
}
