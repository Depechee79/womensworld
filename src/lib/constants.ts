export const Z_INDEX = {
  base: 0,
  content: 1,
  sticky: 10,
  overlay: 20,
  modal: 30,
  toast: 40,
  nav: 50,
  whatsapp: 60,
} as const

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const

export const EASINGS = {
  outExpo: 'power3.out',
  outQuart: 'power2.out',
  inOutQuint: 'power3.inOut',
  smooth: 'power1.out',
  linear: 'none',
} as const

export const SITE = {
  name: 'Womensworld',
  owner: 'Johana Osorio',
  phone: '+34644147783',
  email: 'Elpoderfemenino29@gmail.com',
  instagram: 'https://instagram.com/Womensworld.bcn',
  instagramHandle: '@Womensworld.bcn',
  city: 'Barcelona',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://womensworld-red.vercel.app',
} as const
