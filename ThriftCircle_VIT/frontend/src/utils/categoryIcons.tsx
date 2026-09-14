import {
  BookOpen, Laptop, Gamepad2, Shirt, Home, CookingPot,
  Wrench, Dumbbell, Bike, Sofa, Utensils, Package,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const ICONS_BY_SLUG: Record<string, LucideIcon> = {
  books: BookOpen,
  electronics: Laptop,
  'video-games': Gamepad2,
  clothes: Shirt,
  household: Home,
  kitchen: CookingPot,
  tools: Wrench,
  sports: Dumbbell,
  vehicles: Bike,
  furniture: Sofa,
  food: Utensils,
  other: Package,
};

interface CategoryIconProps {
  slug?: string | null;
  className?: string;
}

export const CategoryIcon = ({ slug, className = 'h-5 w-5' }: CategoryIconProps) => {
  const Icon = (slug && ICONS_BY_SLUG[slug]) || Package;
  return <Icon className={className} strokeWidth={1.75} />;
};
