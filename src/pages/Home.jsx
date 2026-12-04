import Page from '../components/layout/Page';
import useSeo from '../lib/useSeo';
import Hero from '../components/sections/Hero';
import Clients from '../components/sections/Clients';
import WhyChoose from '../components/sections/WhyChoose';
import FeatureBand from '../components/sections/FeatureBand';
import ServicesGrid from '../components/sections/ServicesGrid';
import Results from '../components/sections/Results';
import WorkShowcase from '../components/sections/WorkShowcase';
import Industries from '../components/sections/Industries';
import TalkCTA from '../components/sections/TalkCTA';
import Workflow from '../components/sections/Workflow';
import Numbers from '../components/sections/Numbers';
import Testimonials from '../components/sections/Testimonials';
import FAQ from '../components/sections/FAQ';
import FinalCTA from '../components/sections/FinalCTA';

export default function Home() {
  useSeo(null);
  return (
    <Page>
      <Hero />
      <Clients />
      <WhyChoose />
      <FeatureBand />
      <ServicesGrid />
      <Results />
      <WorkShowcase />
      <Industries />
      <TalkCTA />
      <Workflow />
      <Numbers />
      <Testimonials />
      <FAQ />
      <FinalCTA />
    </Page>
  );
}
