"use client";

import React from 'react';
import {
    ArrowRight,
    Activity,
    Building,
    Building2,
    Dumbbell,
    HardHat,
    Monitor,
    Stethoscope,
    Truck,
    Users
} from 'lucide-react';
import Link from 'next/link';
import { Reveal } from '@/components/Reveal';
import { ContactCTA } from '@/components/shared/ContactCTA';

const topSellingProducts = [
    {
        title: "Construction Management Software",
        icon: HardHat,
        color: "text-blue-500",
        borderColor: "border-blue-600/30",
        hoverBg: "hover:bg-blue-600/10",
        solutions: ["Projects & Job Management", "GPS Timesheets & Crew Clock", "Blueprints & PDF Viewer", "Daily Logs, RFIs & POs"],
        link: "/top-selling/construction-management"
    },
    {
        title: "Property Management Software (Doorloop)",
        icon: Building,
        color: "text-emerald-500",
        borderColor: "border-emerald-600/30",
        hoverBg: "hover:bg-emerald-600/10",
        solutions: ["Automated Rent Collection", "Lease & Tenant Portals", "Property Accounting Suite", "Maintenance Work Orders"],
        link: "/top-selling/property-management-doorloop"
    },
    {
        title: "Gym & Fitness Management Software",
        icon: Dumbbell,
        color: "text-orange-500",
        borderColor: "border-orange-600/30",
        hoverBg: "hover:bg-orange-600/10",
        solutions: ["Member Plans & Renewals", "QR Check-In & Attendance", "Trainer & Class Scheduling", "Automated Billing & POS"],
        link: "/top-selling/gym-management"
    },
    {
        title: "AI Workforce & HCM Platform",
        icon: Users,
        color: "text-cyan-500",
        borderColor: "border-cyan-600/30",
        hoverBg: "hover:bg-cyan-600/10",
        solutions: ["AI-Powered HR Portals", "Automated Payroll Engine", "Smart Attendance & Leave", "People & KPI Analytics"],
        link: "/top-selling/hcm-workforce"
    },
    {
        title: "Real Estate & Property SaaS (Horizex)",
        icon: Building2,
        color: "text-yellow-500",
        borderColor: "border-yellow-600/30",
        hoverBg: "hover:bg-yellow-600/10",
        solutions: ["Admin, Owner & Tenant Portals", "Rent Roll & Lease Lifecycle", "QuickBooks Accounting Sync", "Inspections & Comms Hub"],
        link: "/top-selling/horizex-property"
    },
    {
        title: "Workforce Monitoring & Analytics",
        icon: Monitor,
        color: "text-purple-500",
        borderColor: "border-purple-600/30",
        hoverBg: "hover:bg-purple-600/10",
        solutions: ["Live Activity Monitoring", "App & Productivity Trends", "Automated Timesheets", "Team Performance Insights"],
        link: "/top-selling/employee-monitoring"
    },
    {
        title: "Logistics OS & WMS Software",
        icon: Truck,
        color: "text-sky-500",
        borderColor: "border-sky-600/30",
        hoverBg: "hover:bg-sky-600/10",
        solutions: ["Fleet & Route Dispatch", "Warehouse & Yard WMS", "Barcode Scanning & Putaway", "Driver Mobile POD App"],
        link: "/top-selling/logistics-wms"
    },
    {
        title: "MedCare Clinical & Billing Platform",
        icon: Stethoscope,
        color: "text-rose-500",
        borderColor: "border-rose-600/30",
        hoverBg: "hover:bg-rose-600/10",
        solutions: ["Multi-Modality Clinical EMR", "AI-Assisted Doctor Notes", "CMS-1500 Medical Billing", "Patient Packet Builder"],
        link: "/top-selling/medcare-billing"
    },
    {
        title: "Allied Health Practice Management",
        icon: Activity,
        color: "text-teal-500",
        borderColor: "border-teal-600/30",
        hoverBg: "hover:bg-teal-600/10",
        solutions: ["Unified Clinic Scheduling", "AI Clinical Scribe & SOAP", "NDIS & Medicare Billing", "Specialty Care Templates"],
        link: "/top-selling/zealthos-allied-health"
    }
];

export default function ServicesPage() {
    return (
        <div className="bg-black text-white pt-5 lg:pt-8 pb-2 font-sans selection:bg-yellow-500 selection:text-black">
            {/* Header */}
            <section className="container mx-auto px-4 sm:px-6 max-w-7xl mb-4">
                <div className="border-b border-zinc-800 pb-4">
                    <Reveal>
                        <div className="inline-block bg-yellow-500 text-black text-[10px] font-black uppercase tracking-[0.3em] px-3 py-1 mb-2">
                            Services · Top Selling Products
                        </div>
                    </Reveal>
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                        <Reveal delay={0.2}>
                            <h1 className="text-3xl md:text-5xl font-display uppercase tracking-tighter leading-none">
                                <span className="text-white">TOP SELLING</span> <span className="text-yellow-500">PRODUCTS.</span>
                            </h1>
                        </Reveal>
                        <Reveal delay={0.4}>
                            <p className="text-xs md:text-sm text-zinc-300 max-w-xl font-light italic border-l-2 border-yellow-500 pl-4 lg:mb-0.5">
                                "Explore our 9 flagship ready-to-launch SaaS platforms — complete with source code, branding customization, and rapid deployment."
                            </p>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* Top Selling Products 3x3 Grid */}
            <section className="container mx-auto px-4 sm:px-6 max-w-7xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border border-zinc-800 mb-4">
                {topSellingProducts.map((product, idx) => (
                    <Link
                        key={product.link}
                        href={product.link}
                        className={`group p-6 md:p-8 border-zinc-800 transition-all duration-500 ${idx % 2 === 0 ? 'md:border-r' : ''} ${idx % 3 !== 2 ? 'lg:border-r' : 'lg:border-r-0'} ${idx >= 1 ? 'border-t' : ''} ${idx === 1 ? 'md:border-t-0' : ''} ${idx === 2 ? 'lg:border-t-0' : ''} ${idx >= 3 ? 'lg:border-t' : ''} ${product.hoverBg} cursor-pointer relative overflow-hidden flex flex-col`}
                    >
                        {/* Visual Decoration */}
                        <div className="absolute -right-8 -bottom-8 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity duration-700 pointer-events-none">
                            <product.icon size={200} />
                        </div>

                        <div className="relative z-10 flex flex-col flex-1">
                            <div className="mb-6 p-3 w-fit border border-zinc-700 bg-black group-hover:border-yellow-500 transition-colors">
                                <product.icon size={24} className={`${product.color} group-hover:scale-110 transition-transform`} />
                            </div>

                            <h3 className="text-2xl font-display uppercase mb-4 group-hover:text-white transition-colors leading-tight">
                                {product.title}
                            </h3>

                            <div className="space-y-2 mb-6">
                                {product.solutions.map((sol, sIdx) => (
                                    <div key={sIdx} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-zinc-500 group-hover:text-zinc-300">
                                        <div className="w-1 h-1 bg-zinc-700 rounded-full group-hover:bg-yellow-500 shrink-0" />
                                        {sol}
                                    </div>
                                ))}
                            </div>

                            <div className="mt-auto flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600 group-hover:text-yellow-500 transition-all">
                                EXPLORE PRODUCT <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                            </div>
                        </div>
                    </Link>
                ))}
            </section>

            {/* CTA Section */}
            <ContactCTA />

            {/* Global CSS Style tag for text stroke if not in globals.css */}
            <style jsx global>{`
        .text-stroke-white {
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.3);
        }
      `}</style>
        </div>
    );
}
