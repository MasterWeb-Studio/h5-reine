import type { Section } from '../lib/content-types';
import { Hero } from './sections/Hero';
import { FeatureGrid } from './sections/FeatureGrid';
import { About } from './sections/About';
import { Services } from './sections/Services';
import { Testimonials } from './sections/Testimonials';
import { Cta } from './sections/Cta';
import { Contact } from './sections/Contact';
import { AppointmentForm } from './sections/AppointmentForm';
import { Faq } from './sections/Faq';
import { Stats } from './sections/Stats';
import { Team } from './sections/Team';
import { Projects } from './sections/Projects';
import { Products } from './sections/Products';
import { Blog } from './sections/Blog';

export function SectionRenderer({ section }: { section: Section }) {
  switch (section.type) {
    case 'hero':
      return <Hero data={section} />;
    case 'feature-grid':
      return <FeatureGrid data={section} />;
    case 'about':
      return <About data={section} />;
    case 'services':
      return <Services data={section} />;
    case 'testimonials':
      return <Testimonials data={section} />;
    case 'cta':
      return <Cta data={section} />;
    case 'contact':
      return <Contact data={section} />;
    case 'appointment':
      return <AppointmentForm data={section} />;
    case 'faq':
      return <Faq data={section} />;
    case 'stats':
      return <Stats data={section} />;
    case 'team':
      return <Team data={section} />;
    case 'projects':
      return <Projects data={section} />;
    case 'products':
      return <Products data={section} />;
    case 'blog':
      return <Blog data={section} />;
    default: {
      const _exhaustive: never = section;
      void _exhaustive;
      return null;
    }
  }
}
