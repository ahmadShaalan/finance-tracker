import {
  Navbar,
  Hero,
  Features,
  HowItWorks,
  CallToAction,
  Footer,
} from '../components';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
