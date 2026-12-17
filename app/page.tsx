import BookButton from '@/components/BookButton';
import Clubhouse from '@/components/Clubhouse';
import Compare from '@/components/Compare';
import EnquiryForm from '@/components/EnquiryForm';
import Gallery from '@/components/Gallery';
import Header from '@/components/Header';
import MasterPlan from '@/components/MasterPlan';
import Pricing from '@/components/Pricing';
import SmoothScroll from '@/components/SmoothScroll';
import Viewer from '@/components/Viewer';
import Wellness from '@/components/Wellness';
import {Developer, Faq, Footer, Hero, Location, Numbers, Overview, Sports, VillaFacts} from '@/components/sections';
import {Amenities, FloorPlans} from '@/components/tabbed';
import {Eyebrow, H2} from '@/components/ui';
import {SITE} from '@/lib/site';

// Facts about the project in the format search engines read
const facts = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  url: SITE.url,
  name: SITE.title,
  description: SITE.description,
  inLanguage: 'en-IN',
  primaryImageOfPage: `${SITE.url}/share.jpg`,
  about: {
    '@type': 'GatedResidenceCommunity',
    name: 'Urbanrise Paradise on Earth',
    description: SITE.description,
    image: `${SITE.url}/share.jpg`,
    address: {'@type': 'PostalAddress', addressLocality: 'Kothur, Ranga Reddy district', postalCode: '509228', addressRegion: 'Telangana', addressCountry: 'IN'},
    amenityFeature: ['Two clubhouses', 'One-acre central park', 'Pickleball courts', 'Badminton court', 'Cryotherapy and cold plunges', 'Outdoor gym', 'Miyawaki forest', 'Organic greenhouse'].map(name => ({'@type': 'LocationFeatureSpecification', name, value: true})),
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(facts)}} />
      <Header />
      <main>
        <Hero />
        <Overview />
        <Numbers />
        <section id="villas" className="bg-night py-section text-cream">
          <div className="mt-2.5 mb-7 px-page text-center sm:mb-10 min-[801px]:mt-4 md:mb-[2.6svh]">
            <Eyebrow light center>The villas</Eyebrow>
            <H2 light className="mt-5 md:mt-3">From the lane <em className="block">to your front door.</em></H2>
          </div>
          <Compare />
          <VillaFacts />
        </section>
        <FloorPlans />
        <Pricing />
        <MasterPlan />
        <Clubhouse />
        <Wellness />
        <Amenities />
        <Sports />
        <Gallery />
        <Location />
        <Developer />
        <Faq />
      </main>
      <Footer />
      <BookButton />
      <EnquiryForm />
      <Viewer />
      <SmoothScroll />
    </>
  );
}
