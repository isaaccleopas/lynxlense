/**
 * ALL editable content for the LYNX.LENSE portfolio lives here.
 * Components never hardcode copy — edit this file to update the site.
 * Work titles/descriptions/links sourced from the Notion portfolio
 * (see AGENT.md "Portfolio source"). Add a video by setting `videoUrl`
 * to a YouTube, Vimeo, or Google Drive file URL on a project.
 */

export type CategoryId =
  | 'weddings-events'
  | 'corporate-ngo'
  | 'church'
  | 'adverts-reels'
  | 'documentaries'
  | 'lifestyle-vlogs';

export interface Category {
  id: CategoryId;
  label: string;
}

export const categories: Category[] = [
  { id: 'weddings-events', label: 'Weddings and events' },
  { id: 'corporate-ngo', label: 'Corporate and NGO' },
  { id: 'church', label: 'Church' },
  { id: 'adverts-reels', label: 'Adverts and reels' },
  { id: 'documentaries', label: 'Documentaries' },
  // Added for the Notion "Lifestyle/Vlog" + talking-head work.
  { id: 'lifestyle-vlogs', label: 'Lifestyle and vlogs' },
];

export type ProjectKind = 'video' | 'photo-folder' | 'placeholder';

export interface Project {
  id: string;
  title: string;
  description: string;
  categories: CategoryId[];
  kind: ProjectKind;
  /** YouTube / Vimeo / Google Drive video URL. null = "coming soon". */
  videoUrl?: string | null;
  /** External link for photo-folder projects (opened in a new tab). */
  externalUrl?: string | null;
  /** Local extracted-frame thumbnail in /public/thumbs (no external hosts). */
  thumbnail?: string | null;
  /** True source aspect ratio ("9 / 16" portrait, "16 / 9" landscape) so cards never crop the frame. */
  aspect?: string;
  featured?: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  priceNote: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export const site = {
  name: 'LYNX.LENSE',
  tagline: 'Light, lenses, memories.',
  role: 'Videographer in Jos, Plateau State',
  location: 'Jos, Plateau State, Nigeria',
  specialisation:
    'Videographer and video editor specializing in events, talking head videos, lifestyle vlogs, and storytelling. I turn raw footage into polished, engaging videos.',
  bio: "I'm Lynx, a videographer based in Jos, Plateau State, working with clients near and far. I love capturing moments and shaping them into stories people want to watch again and again. Whatever the occasion, I bring clear storytelling and polished motion to every frame.",
  facts: [
    '3 years of experience',
    '3 major projects for Chayah Hope Foundation in one month',
    'Remote and on-location',
  ],
  trustBand:
    'Trusted by Chayah Hope Foundation. Three major video projects delivered in one month.',
  /** Set to a YouTube/Vimeo/Drive URL to show the hero showreel. */
  showreelUrl:
    'https://drive.google.com/file/d/10hJaRhg9rUGEodqU5nm1EvoQPzCxbfzi/view?usp=drivesdk' as string | null,
  showreelPoster: '/thumbs/praise-sunday-recap.jpg',
  aboutPhoto: '/about-lynx.jpg',
  /** Silhouette photo used as the booking CTA band backdrop. */
  behindLensPhoto: '/behind-lens.jpg',
  showreelLabel: 'Showreel coming soon',
  ctaBand: {
    title: 'Have a date in mind?',
    text: 'Send a quick message with your event details and Lynx will come back with a custom quote.',
  },
};

export const contact = {
  // From the Notion portfolio (supersedes the earlier number in AGENT.md history).
  whatsappDisplay: '+234 816 530 0455',
  whatsappNumber: '2348165300455', // digits only, for wa.me
  whatsappPrefill: "Hi Lynx, I'm {name} and I'd love to book a videography session with you",
  email: 'lynxtechy@gmail.com',
  instagramUrl: 'https://www.instagram.com/lynx_lense',
  instagramLabel: '@lynx_lense',
  // Notion lists "TikTok: Lynx.ur" — confirm the exact handle URL with the client.
  tiktokUrl: 'https://www.tiktok.com/@lynx.ur',
  tiktokLabel: 'Lynx.ur',
  notionUrl:
    'https://orchid-cow-de7.notion.site/LYNX-UR-VIDEOGRAPHER-VIDEO-EDITOR-40512abd90d080a58ff9c4b136b81e6a',
};

export const projects: Project[] = [
  {
    id: 'chayah-hope-foundation',
    title: 'Chayah Hope Foundation',
    description:
      "An NGO documentary highlighting the vision, activities, and impact of the Chayah Hope Foundation — and its commitment to making a meaningful difference in people's lives.",
    categories: ['corporate-ngo', 'documentaries'],
    kind: 'video',
    videoUrl:
      'https://drive.google.com/file/d/1Xr4XkNAANeqhUVS0Z7Owa7iRJqakYqHk/view?usp=drivesdk',
    thumbnail: '/thumbs/chayah-hope-foundation.jpg',
    aspect: '16 / 9',
    featured: true,
  },
  {
    id: 'wedding-film',
    title: 'A Celebration of Love — Wedding Film',
    description:
      "A beautiful celebration of love, commitment, and the beginning of a new chapter. This project captures the special moments, emotions, and highlights of a couple's wedding day through cinematic storytelling.",
    categories: ['weddings-events'],
    kind: 'video',
    videoUrl:
      'https://drive.google.com/file/d/1G-tsTncaAiYPkc_PY7gKIXvzEmyiDv8V/view?usp=drivesdk',
    thumbnail: '/thumbs/wedding-film.jpg',
    aspect: '9 / 16',
  },
  {
    id: 'bridal-shower',
    title: 'Bridal Shower',
    description:
      'A beautiful capture of love, friendship, laughter, and unforgettable moments as friends and family gathered to celebrate the bride-to-be ahead of her wedding day.',
    categories: ['weddings-events'],
    kind: 'video',
    videoUrl:
      'https://drive.google.com/file/d/1IqS_nR-hNoPKdzr97qxc4fPtsuI-8kW-/view?usp=drivesdk',
    thumbnail: '/thumbs/bridal-shower.jpg',
    aspect: '9 / 16',
  },
  {
    id: 'praise-sunday-recap',
    title: 'Praise Sunday Recap',
    description:
      'Captured and highlighted key moments from the dance and the church service.',
    categories: ['church', 'weddings-events'],
    kind: 'video',
    videoUrl:
      'https://drive.google.com/file/d/10hJaRhg9rUGEodqU5nm1EvoQPzCxbfzi/view?usp=drivesdk',
    thumbnail: '/thumbs/praise-sunday-recap.jpg',
    aspect: '9 / 16',
  },
  {
    id: 'cultural-day',
    title: 'Cultural Day Event',
    description:
      'Highlighting different cultures and their activities — from dances, to food, to their attires — giving the full show in a well detailed video.',
    categories: ['weddings-events'],
    kind: 'video',
    videoUrl:
      'https://drive.google.com/file/d/1AMPpEPlJGzCBECUKMFyhj9DxIdQ1RvQ6/view?usp=drivesdk',
    thumbnail: '/thumbs/cultural-day.jpg',
    aspect: '9 / 16',
  },
  {
    id: 'phone-store-promo',
    title: 'Phone Store Promo',
    description:
      "A promotional video showcasing the store's phones and products with clean, eye-catching visuals designed to attract customers.",
    categories: ['adverts-reels'],
    kind: 'video',
    videoUrl:
      'https://drive.google.com/file/d/1OmNNSF92Gs0f9NfhxJ7cpgeWEnrS4Tx8/view?usp=drivesdk',
    thumbnail: '/thumbs/phone-store-promo.jpg',
    aspect: '9 / 16',
  },
  {
    id: 'barbers-day',
    title: "Barber's Day",
    description:
      "Highlight video capturing the energy of Barber's Day at the barbershop, from fresh cuts and sharp finishes to the atmosphere in the shop.",
    categories: ['adverts-reels'],
    kind: 'video',
    videoUrl:
      'https://drive.google.com/file/d/1jFKpRDH0mjbWQm0BoMWJn9zv1PqaJmhL/view?usp=drivesdk',
    thumbnail: '/thumbs/barbers-day.jpg',
    aspect: '9 / 16',
  },
  {
    id: 'lifestyle-the-book',
    title: 'Lifestyle — The Book',
    description:
      'A natural, calm scenery shoot with a model reading a book, styled to feel relaxed and effortless.',
    categories: ['lifestyle-vlogs'],
    kind: 'video',
    videoUrl:
      'https://drive.google.com/file/d/1zeBRgdXDSmp9rTpDLTBfihnEOMqPpdEE/view?usp=drivesdk',
    thumbnail: '/thumbs/lifestyle-the-book.jpg',
    aspect: '16 / 9',
  },
  {
    // NOTE: the Notion link for this file ends in a capital "S" and 404s;
    // the working Drive ID ends in a lowercase "s" (corrected 2026-12-20).
    id: 'merge-shots-the-moon',
    title: 'Merge Shots — The Moon',
    description:
      'Editing of random clips from my gallery of outdoor videos, making a fast-paced emotion with typography.',
    categories: ['lifestyle-vlogs'],
    kind: 'video',
    videoUrl:
      'https://drive.google.com/file/d/1rIzX3wbU2q2nB_UUPboKFNIWohKZZ-Xs/view?usp=drivesdk',
    thumbnail: '/thumbs/merge-shots-the-moon.jpg',
    aspect: '16 / 9',
  },
  {
    id: 'talking-head-cage',
    title: 'Talking Head + B-roll — Cage',
    description:
      'An honest look at how hard content creation can be, told through direct-to-camera talking and b-roll of the struggles and wins.',
    categories: ['lifestyle-vlogs'],
    kind: 'video',
    videoUrl:
      'https://drive.google.com/file/d/1zqwoZDw8yk9roWILsWkRj5U6ds7RAMfc/view?usp=drivesdk',
    thumbnail: '/thumbs/talking-head-cage.jpg',
    aspect: '16 / 9',
  },
  {
    id: 'birthday-shoots',
    title: 'Birthday Shoots',
    description:
      'Stylish still photos that capture the celebrant and the mood of their special day. Opens the photo folder on Google Drive.',
    categories: ['weddings-events'],
    kind: 'photo-folder',
    externalUrl: 'https://drive.google.com/drive/folders/15UaZNZY9wiN_o_fXCgbthrbBgsKSt2AM',
    thumbnail: '/thumbs/birthday-shoots.jpg',
    aspect: '4 / 5',
  },
];


export const services: Service[] = [
  {
    id: 'weddings-events',
    title: 'Weddings and events',
    description:
      'Full-day and highlight coverage that captures the moments — and the feeling — of your day.',
    priceNote: 'Custom quote — full-day & highlight coverage',
  },
  {
    id: 'corporate-ngo',
    title: 'Corporate and NGO',
    description:
      'Polished coverage for conferences, campaigns, and foundation projects your audience can trust.',
    priceNote: 'Custom quote — scoped per project',
  },
  {
    id: 'church',
    title: 'Church highlights',
    description:
      'Recaps and highlights that carry the energy of the service long after Sunday ends.',
    priceNote: 'Custom quote — service & event coverage',
  },
  {
    id: 'adverts-reels',
    title: 'Adverts and social reels',
    description:
      'Clean, eye-catching promos and reels designed to attract customers and hold attention.',
    priceNote: 'Custom quote — per product or campaign',
  },
  {
    id: 'documentaries',
    title: 'Documentaries',
    description: 'Story-led short documentaries shaped around real people and real moments.',
    priceNote: 'Custom quote — scoped per story',
  },
  {
    id: 'lifestyle-talking-head',
    title: 'Lifestyle, vlogs & talking head',
    description:
      'Lifestyle shoots, vlogs, and direct-to-camera talking-head videos with b-roll storytelling.',
    priceNote: 'Custom quote — per shoot or video',
  },
];

/** Empty on purpose — the Testimonials section stays hidden until entries are added. */
export const testimonials: Testimonial[] = [];
