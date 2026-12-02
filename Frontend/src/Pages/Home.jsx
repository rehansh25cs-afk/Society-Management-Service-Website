import CTABanner from '../components/CTABanner';
import Dilemmas from '../components/Dilemmas';
import Hero from '../components/Hero';
import Hubs from '../components/Hubs';
import KnowledgeCenter from '../components/KnowledgeCenter';
import NewsDesk from '../components/NewsDesk';
import ServicesGrid from '../components/ServicesGrid';
import SocietiesServed from '../components/SocietiesServed';
import SocietyTypes from '../components/SocietyTypes';

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <SocietyTypes />
      <Dilemmas />
      <ServicesGrid />
      <SocietiesServed />
      <Hubs />

      {/* Knowledge Center & Live Updates Dual Column */}
      <section className="w-full px-gutter-mobile sm:px-gutter py-space-xl bg-surface-container-low">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-space-xl">
          <KnowledgeCenter />
          <NewsDesk />
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
