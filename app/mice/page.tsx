import React from 'react';
import MiceHero from '@/components/mice/MiceHero';
import MicePainPoint from '@/components/mice/MicePainPoint';
import MiceSolutions from '@/components/mice/MiceSolutions';
import MiceLogistics from '@/components/mice/MiceLogistics';
import MiceSocialProof from '@/components/mice/MiceSocialProof';
import MiceFooter from '@/components/mice/MiceFooter';

export default function MicePage() {
    return (
        <main className="min-h-screen bg-[#050505] text-white selection:bg-laser-blue selection:text-black">
            <MiceHero />
            <MicePainPoint />
            <MiceSolutions />
            <MiceLogistics />
            <MiceSocialProof />
            <MiceFooter />
        </main>
    );
}
