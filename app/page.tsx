import HeroSection from './components/HeroSection';

export default function Home() {
  return (
    <main className="bg-black">
      <HeroSection />
      
      <section className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#c9b8a3' }}>
        <div className="text-center">
          <p className="text-gray-900 text-lg md:text-xl font-light">
            Your next section goes here.
          </p>
        </div>
      </section>
    </main>
  );
}