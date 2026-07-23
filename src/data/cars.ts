export interface Car {
  id: string;
  name: string;
  subtitle: string;
  category: 'V12' | 'V8 Turbo' | 'Electric' | 'Hypercar';
  year: number;
  horsepower: number;
  topSpeed: number; // in km/h
  acceleration: number; // 0-100 km/h in seconds
  engine: string;
  torque: number; // in Nm
  weight: number; // in kg
  price: string;
  description: string;
  image: string;
  badge: string;
  accentColor: string;
}

export const CARS_DATA: Car[] = [
  {
    id: 'apex-gt',
    name: 'Apex GT',
    subtitle: 'Pure V12 Atmospheric Supremacy',
    category: 'V12',
    year: 2025,
    horsepower: 850,
    topSpeed: 355,
    acceleration: 2.5,
    engine: '6.5L Naturally Aspirated V12',
    torque: 780,
    weight: 1380,
    price: '$2,800,000',
    description: 'The pinnacle of combustion engineering. Crafted with a titanium-valved 6.5L V12 screaming to 9,500 RPM, enclosed in an aerospace-grade carbon monocoque.',
    image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=1200&auto=format&fit=crop',
    badge: 'Flagship V12',
    accentColor: 'from-amber-500 to-yellow-300',
  },
  {
    id: 'velocity-x',
    name: 'Velocity X',
    subtitle: 'Twin-Turbocharged Precision',
    category: 'V8 Turbo',
    year: 2025,
    horsepower: 780,
    topSpeed: 340,
    acceleration: 2.7,
    engine: '4.0L Twin-Turbo V8 Hybrid',
    torque: 850,
    weight: 1420,
    price: '$2,150,000',
    description: 'Relentless boost combined with instant electric torque vectoring. Engineered to carve corners at lateral G-forces previously deemed impossible for road vehicles.',
    image: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?q=80&w=1200&auto=format&fit=crop',
    badge: 'Track Focused',
    accentColor: 'from-red-600 to-orange-400',
  },
  {
    id: 'aurora-s',
    name: 'Aurora S',
    subtitle: 'Quiet Electric Violence',
    category: 'Electric',
    year: 2026,
    horsepower: 1200,
    topSpeed: 410,
    acceleration: 1.85,
    engine: 'Quad-Motor Solid-State EV',
    torque: 1400,
    weight: 1650,
    price: '$3,400,000',
    description: 'A revolutionary leap into hyper-electric performance. Four independent solid-state motors deliver instant 1,400 Nm of torque with active aerodynamic grounding.',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop',
    badge: 'Hyper Electric',
    accentColor: 'from-cyan-500 to-blue-400',
  },
  {
    id: 'hyperion-r',
    name: 'Hyperion R',
    subtitle: 'Limited Endurance Prototype',
    category: 'Hypercar',
    year: 2025,
    horsepower: 960,
    topSpeed: 380,
    acceleration: 2.1,
    engine: 'Formula-1 Derived V6 Hybrid',
    torque: 920,
    weight: 1250,
    price: '$4,200,000',
    description: 'Bred directly from Le Mans prototype architecture. Features active ground-effect venturis, dual kinetic energy recovery, and extreme downforce tuning.',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1200&auto=format&fit=crop',
    badge: 'Strictly 25 Units',
    accentColor: 'from-emerald-500 to-teal-300',
  },
];
