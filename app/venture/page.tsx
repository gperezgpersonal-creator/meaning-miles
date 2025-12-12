import React from 'react';
import VentureHero from '@/components/venture/VentureHero';
import VenturePromise from '@/components/venture/VenturePromise';
import VentureCollections from '@/components/venture/VentureCollections';
import VentureDestinations from '@/components/venture/VentureDestinations';
import VentureFooter from '@/components/venture/VentureFooter';

export default function VenturePage() {
    return (
        <main className="min-h-screen bg-cream-white text-gray-800 selection:bg-solar-orange selection:text-white">
            <VentureHero />
            <VenturePromise />
            <VentureCollections />
            <VentureDestinations />
            <VentureFooter />
        </main>
    );
}
