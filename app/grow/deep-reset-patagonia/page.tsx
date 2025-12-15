import React from 'react';
import PatagoniaHero from '@/components/grow/deep-reset/PatagoniaHero';
import TheDiagnosis from '@/components/grow/deep-reset/TheDiagnosis';
import TheExperience from '@/components/grow/deep-reset/TheExperience';
import TheLodge from '@/components/grow/deep-reset/TheLodge';
import ItineraryTimeline from '@/components/grow/deep-reset/ItineraryTimeline';
import Facilitator from '@/components/grow/deep-reset/Facilitator';
import PricingAndFAQ from '@/components/grow/deep-reset/PricingAndFAQ';

export default function DeepResetPatagoniaPage() {
    return (
        <main className="bg-black text-white min-h-screen selection:bg-neon-lime selection:text-black">
            <PatagoniaHero />
            <TheDiagnosis />
            <TheExperience />
            <TheLodge />
            <ItineraryTimeline />
            <Facilitator />
            <PricingAndFAQ />
        </main>
    );
}
