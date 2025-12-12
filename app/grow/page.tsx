import React from 'react';
import GrowHero from '@/components/grow/GrowHero';
import GrowProblemSolution from '@/components/grow/GrowProblemSolution';
import GrowCatalog from '@/components/grow/GrowCatalog';
import GrowCustom from '@/components/grow/GrowCustom';
import GrowMethodology from '@/components/grow/GrowMethodology';
import GrowFooter from '@/components/grow/GrowFooter';

export default function GrowPage() {
    return (
        <main className="min-h-screen bg-deep-charcoal text-white selection:bg-neon-lime selection:text-black">
            <GrowHero />
            <GrowProblemSolution />
            <GrowCatalog />
            <GrowCustom />
            <GrowMethodology />
            <GrowFooter />
        </main>
    );
}
