# OperaCars 🏎️

A stunning, modern website for a high-performance sports car agency built with cutting-edge web technologies. Featuring immersive 3D visualizations, smooth animations, and a luxury brand experience.

## ✨ Features

- **3D Car Visualizations** - Interactive 3D models powered by Three.js and React Three Fiber
- **Smooth Animations** - Professional motion design using GSAP and Framer Motion
- **Modern UI** - Beautiful, responsive design with Tailwind CSS
- **Performance Optimized** - Built with Next.js 16 for optimal speed and SEO
- **Type Safe** - Full TypeScript support for robust development
- **Smooth Scrolling** - Enhanced scroll experience with Lenis

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org) 16.2.11
- **UI Library**: React 19.2.4
- **Styling**: [Tailwind CSS](https://tailwindcss.com) 4
- **3D Graphics**: 
  - [Three.js](https://threejs.org) 0.185.1
  - [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber/) 9.6.1
  - [@react-three/drei](https://github.com/pmndrs/drei) 10.7.7
- **Animations**:
  - [GSAP](https://gsap.com) 3.15.0
  - [Framer Motion](https://www.framer.com/motion/) 12.42.2
- **Utilities**:
  - [Lenis](https://lenis.darkroom.engineering/) 1.3.25 - Smooth scrolling
  - [Split Type](https://www.npmjs.com/package/split-type) 0.3.4 - Text animation
  - [class-variance-authority](https://cva.style/) 0.7.1 - Component variants
- **Language**: [TypeScript](https://www.typescriptlang.org) 5

## 📂 Project Structure

```
OperaCars/
├── src/
│   ├── app/              # Next.js app directory
│   │   ├── layout.tsx    # Root layout
│   │   ├── page.tsx      # Home page
│   │   └── globals.css   # Global styles
│   ├── components/       # Reusable React components
│   │   ├── hero/         # Hero section components
│   │   ├── navigation/   # Navigation components
│   │   ├── providers/    # App providers
│   │   └── ui/           # UI components library
│   ├── sections/         # Page sections
│   │   ├── hero/         # Hero section
│   │   ├── about/        # About section
│   │   ├── featured-cars/# Featured cars showcase
│   │   ├── gallery/      # Car gallery
│   │   ├── performance/  # Performance section
│   │   ├── technology/   # Technology section
│   │   └── contact/      # Contact section
│   ├── data/             # Data files and constants
│   └── three/            # Three.js models and utilities
├── public/               # Static assets
├── tailwind.config.js    # Tailwind CSS configuration
├── tsconfig.json         # TypeScript configuration
├── next.config.ts        # Next.js configuration
└── package.json          # Project dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, pnpm, or bun package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/hamza11x/OperaCars.git
cd OperaCars
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

### Development

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

The page will auto-update as you edit files. Try modifying `src/app/page.tsx` to see changes in real-time.

### Production Build

```bash
npm run build
npm start
# or
yarn build
yarn start
```

### Linting

```bash
npm run lint
```

## 📱 Key Sections

- **Hero** - Immersive landing section with 3D elements
- **Featured Cars** - Showcase of premium vehicle models
- **Gallery** - Visual gallery of cars and experiences  
- **Technology** - Advanced features and specifications
- **Performance** - Speed and capability highlights
- **About** - Agency information and values
- **Contact** - Get in touch with the team

## 🎨 Design System

The project uses Tailwind CSS with custom configuration for:
- Color schemes optimized for luxury branding
- Responsive grid and spacing system
- Custom animations and transitions
- Typography hierarchy

## 🚢 Deployment

Deploy easily to [Vercel](https://vercel.com):

```bash
npm install -g vercel
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments on every push.

Learn more in the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying).

## 📚 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Three.js Documentation](https://threejs.org/docs/)
- [React Three Fiber Guide](https://docs.pmnd.rs/react-three-fiber/)
- [GSAP Docs](https://gsap.com/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

## 📝 License

This project is open source and available under the MIT License.

## 👤 Author

Created by [hamza11x](https://github.com/hamza11x)

---

**Made with ❤️ for sports car enthusiasts**