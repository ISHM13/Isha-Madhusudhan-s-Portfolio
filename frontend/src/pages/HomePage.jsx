/**
 * HomePage.jsx  —  route: /
 * TODO: replace placeholder copy with your actual tagline.
 */
import Button from '../components/ui/Button.jsx';

export default function HomePage() {
  return (
    <section className="section-container flex flex-col justify-center min-h-[calc(100vh-4rem)]">
      <p className="text-brand-muted text-sm mb-3 tracking-widest uppercase">Hey, I'm</p>
      <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-6">Isha Madhusudhan</h1>
      <p className="text-xl text-brand-muted max-w-xl mb-10 leading-relaxed">
        {/* TODO: write your tagline */}
        Software engineer & aspiring PM — building things at the intersection of
        technology, design, and community.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button href="/projects">View my work</Button>
        <Button variant="outline" href="/about">About me</Button>
      </div>
    </section>
  );
}
