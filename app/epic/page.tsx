import React from 'react';
import EpicHero from '@/components/epic/EpicHero';
import EpicGuarantee from '@/components/epic/EpicGuarantee';
import EpicCalendar from '@/components/epic/EpicCalendar';
import EpicCustom from '@/components/epic/EpicCustom';
import EpicAftermovie from '@/components/epic/EpicAftermovie';
import EpicFooter from '@/components/epic/EpicFooter';

export default function EpicPage() {
    return (
        <main className="min-h-screen bg-black text-white selection:bg-neon-magenta selection:text-white">
            <EpicHero />
            <EpicGuarantee />
            <EpicCalendar />
            <EpicCustom />
            <EpicAftermovie />
            <EpicFooter />
        </main>
    );
}
