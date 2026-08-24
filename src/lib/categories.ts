import type { Category } from './types';

export const CATEGORIES: Category[] = [
  {
    slug: 'wedding-planner-book',
    name: 'Wedding Planner Book',
    description: 'Stay organized with beautifully crafted wedding planner books.',
    image: '/images/cat-planner.jpg',
  },
  {
    slug: 'checklist',
    name: 'Checklist',
    description: 'Complete wedding checklists to keep you on track.',
    image: '/images/cat-checklist.jpg',
  },
  {
    slug: 'budget-planner',
    name: 'Budget Planner',
    description: 'Plan your wedding budget with elegant financial tools.',
    image: '/images/cat-budget.jpg',
  },
  {
    slug: 'ceremony',
    name: 'Ceremony',
    description: 'Everything you need for a perfect ceremony.',
    image: '/images/cat-ceremony.jpg',
  },
  {
    slug: 'guest-book',
    name: 'Guest Book',
    description: 'Cherish memories with stunning guest books.',
    image: '/images/cat-guestbook.jpg',
  },
  {
    slug: 'welcome-sign',
    name: 'Welcome Sign',
    description: 'Greet your guests with personalized welcome signs.',
    image: '/images/cat-welcome.jpg',
  },
  {
    slug: 'table-numbers',
    name: 'Table Numbers',
    description: 'Elegant table numbers for your reception.',
    image: '/images/cat-table.jpg',
  },
  {
    slug: 'bridesmaid-gifts',
    name: 'Bridesmaid Gifts',
    description: 'Special gifts for your bridal party.',
    image: '/images/cat-bridesmaid.jpg',
  },
  {
    slug: 'bride-accessories',
    name: 'Bride Accessories',
    description: 'Beautiful accessories for the bride.',
    image: '/images/cat-bride.jpg',
  },
  {
    slug: 'reception',
    name: 'Reception',
    description: 'Make your reception unforgettable.',
    image: '/images/cat-reception.jpg',
  },
  {
    slug: 'decoration',
    name: 'Decoration',
    description: 'Stunning decorations for your venue.',
    image: '/images/cat-decoration.jpg',
  },
  {
    slug: 'photo-props',
    name: 'Photo Props',
    description: 'Fun and elegant photo props for guests.',
    image: '/images/cat-photo.jpg',
  },
];

export const getCategoryBySlug = (slug: string): Category | undefined =>
  CATEGORIES.find((c) => c.slug === slug);
