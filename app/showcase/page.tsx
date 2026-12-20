import type { Metadata } from 'next';
import ScrollShowcase from './ScrollShowcase';

export const metadata: Metadata = {
  title: 'AEGIS MK-IV — Scroll-Driven 3D Showcase',
  description:
    'A 4-section scroll-driven 3D product landing page built with Three.js, DRACOLoader, and GSAP ScrollTrigger.',
};

export default function ShowcasePage() {
  return <ScrollShowcase />;
}
