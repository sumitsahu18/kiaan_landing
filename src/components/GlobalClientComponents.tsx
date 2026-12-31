"use client";

import dynamic from 'next/dynamic';
import React from 'react';

const WhatsAppButton = dynamic(() => import('./WhatsAppButton').then(mod => mod.WhatsAppButton), {
    ssr: false
});

const BookConsultationCTA = dynamic(() => import('./BookConsultationCTA').then(mod => mod.BookConsultationCTA), {
    ssr: false
});

const LiveDemoLeadProvider = dynamic(() => import('./shared/LiveDemoLeadProvider').then(mod => mod.LiveDemoLeadProvider), {
    ssr: false
});

export function GlobalClientComponents() {
    return (
        <>
            <WhatsAppButton />
            <BookConsultationCTA />
            <LiveDemoLeadProvider />
        </>
    );
}
