import HeroVideo from './HeroVideo';
import HeroText from './HeroText';
import DynamicIsland from '@/components/hero/DynamicIsland';

export default function Hero() {
  return (
    <div className="relative w-full h-[100vh] overflow-hidden bg-black">
      {/* Background Visual Layer */}
      <HeroVideo />
      
      {/* Main Editorial Text & Entrance Layer */}
      <HeroText />
      
      {/* Top Floating Dynamic Island Navigation Header */}
      <DynamicIsland />
    </div>
  );
}


