import Intro from '@/components/Intro';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center grow p-6 text-center">
      <h1 className="mb-5 text-5xl font-bold font-accent">Auralis</h1>

      <Intro />
    </div>
  );
}
