import { Navbar } from './components/Navbar';
import { InvitationSequence } from './components/InvitationSequence';
import { CoupleReveal } from './components/CoupleReveal';
import { PullThreadCard } from './components/PullThreadCard';
import { CoupleIntro } from './components/CoupleIntro';
import { VenueSection } from './components/VenueSection';
import { EventsSection } from './components/EventsSection';
import { GallerySection } from './components/GallerySection';
import { CountdownSection } from './components/CountdownSection';
import { RsvpSection } from './components/RsvpSection';
import { FinalInvitation } from './components/FinalInvitation';

export default function App() {
  return (
    <div className="min-h-screen bg-[#140609] text-[#E8D6A3]">
      <Navbar />
      <main>
        <InvitationSequence />
        <CoupleReveal />
        <PullThreadCard />
        <CoupleIntro />
        <VenueSection />
        <EventsSection />
        <GallerySection />
        <CountdownSection />
        <RsvpSection />
      </main>
      <FinalInvitation />
    </div>
  );
}
