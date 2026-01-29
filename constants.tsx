
import React from 'react';
import { NavLink, Service, Feature } from './types';

export const WHATSAPP_NUMBER = "+919682524865";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}`;
export const GYM_LOCATION = "Ludhiana, Punjab, India";
export const OWNER_NAME = "Owner";

export const NAV_LINKS: NavLink[] = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Why Us', href: '#features' },
  { name: 'Contact', href: '#contact' },
];

export const SERVICES: Service[] = [
  {
    title: 'Strength Training',
    description: 'Build raw power with our professional-grade heavy iron and modern machines.',
    icon: '💪',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Weight Loss',
    description: 'Scientific fat-loss programs tailored for the Indian lifestyle and diet.',
    icon: '🔥',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Muscle Building',
    description: 'Targeted hypertrophy programs to help you achieve that aesthetic physique.',
    icon: '🏋️‍♂️',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Personal Training',
    description: '1-on-1 guidance from experts who focus on your form and results.',
    icon: '🎯',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Cardio & Fitness',
    description: 'Improve your stamina with our high-tech cardio zone and HIIT circuits.',
    icon: '🏃‍♂️',
    image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&q=80&w=800'
  }
];

export const FEATURES: Feature[] = [
  {
    title: 'Direct Owner Support',
    description: 'Get guidance directly from the owner for your fitness journey.',
    icon: '🤝'
  },
  {
    title: 'Modern Equipment',
    description: 'Latest machines for every muscle group, maintained to perfection.',
    icon: '⚙️'
  },
  {
    title: 'Beginner Friendly',
    description: 'Safe environment for newcomers with dedicated initial guidance.',
    icon: '🌟'
  },
  {
    title: 'Motivational Vibes',
    description: 'High-energy atmosphere with the right music and community.',
    icon: '⚡'
  }
];
