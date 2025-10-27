import { LucideIcon } from 'lucide-react';

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface UseCase {
  role: string;
  icon: LucideIcon;
  description: string;
}

export interface Statistic {
  number: string;
  label: string;
}