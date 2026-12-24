import hotLatte from '@/assets/images/hot-latte.webp'
import baristaServing from '@/assets/images/barista-serving.webp'
import bubbleTea from '@/assets/images/bubble-tea.webp'
import blackTea from '@/assets/images/black-tea.webp'
import dalawellaStorefront from '@/assets/images/dalawella-storefront.webp'
import familyMural from '@/assets/images/family-mural.webp'
import blueCuracao from '@/assets/images/blue-curacao.webp'
import blueCuracaoSquare from '@/assets/images/blue-curacao-square.webp'
import icedCoffee from '@/assets/images/iced-coffee.webp'
import latteArt from '@/assets/images/latte-art.webp'
import milkAlmond from '@/assets/images/milk-almond.webp'
import milkCoconut from '@/assets/images/milk-coconut.webp'
import milkOat from '@/assets/images/milk-oat.webp'
import milkSoya from '@/assets/images/milk-soya.webp'
import icedTea from '@/assets/images/iced-tea.webp'
import milkshake from '@/assets/images/milkshake.webp'
import mochaFrappe from '@/assets/images/mocha-frappe.webp'
import strawberryWaffles from '@/assets/images/strawberry-waffles.webp'
import treatsBox from '@/assets/images/treats-box.webp'
import type { ContentImage } from '@/types/content'

export const images = {
  /* Plant-milk illustrations (square crops, shown as circles on the menu page) */
  milkAlmond: { src: milkAlmond, alt: 'Almonds splashing into milk', width: 320, height: 320 },
  milkCoconut: { src: milkCoconut, alt: 'Coconut in a swirl of milk', width: 320, height: 320 },
  milkOat: { src: milkOat, alt: 'Oats in a swirl of milk', width: 320, height: 320 },
  milkSoya: { src: milkSoya, alt: 'Soya beans in a swirl of milk', width: 320, height: 320 },
  /** Opaque portrait slice from the centre of the mural (no V cut-out), for the tall gallery tile */
  dalawellaStorefront: {
    src: dalawellaStorefront,
    alt: 'The Dalawella branch at dusk: a white container café with glass doors, string lights and palm trees behind',
    width: 1200,
    height: 800,
    position: '90% 50%',
  },
  baristaServing: {
    src: baristaServing,
    alt: 'A barista pouring a leaf of latte art into a cup of coffee',
    width: 740,
    height: 493,
    position: '55% 50%',
  },
  latteArt: {
    src: latteArt,
    alt: 'Hazelnut latte with a leaf of latte art, on a dark wooden table',
    width: 1000,
    height: 750,
  },
  blackTea: {
    src: blackTea,
    alt: 'A cup of black tea on a saucer with two small biscuits, served on a wooden tray',
    width: 1400,
    height: 672,
  },
  blueCuracao: {
    src: blueCuracao,
    alt: 'Blue curaçao mocktail with fresh mint, a lime slice and a glass straw, held in an open hand',
    width: 900,
    height: 1350,
  },
  /** Square crop for the round photo in the story mockup */
  blueCuracaoSquare: {
    src: blueCuracaoSquare,
    alt: 'Blue curaçao mocktail with fresh mint and a lime slice',
    width: 480,
    height: 480,
  },
  familyMural: {
    src: familyMural,
    alt: 'Hand-painted mural of a smiling family holding milkshakes, bubble tea, coffee and cake in front of green and yellow sun rays',
    width: 2000,
    height: 796,
  },
  icedCoffee: {
    src: icedCoffee,
    alt: 'Kopi & Treats iced coffee in a branded cup',
    width: 524,
    height: 1100,
    fit: 'contain',
  },
  hotLatte: {
    src: hotLatte,
    alt: 'A hand holding a Kopi & Treats hot latte',
    width: 750,
    height: 1000,
  },
  bubbleTea: {
    src: bubbleTea,
    alt: 'Two glasses of brown sugar milk bubble tea with tapioca pearls and bamboo straws',
    width: 452,
    height: 678,
    position: '50% 60%',
  },
  strawberryWaffles: {
    src: strawberryWaffles,
    alt: 'Waffle topped with fresh strawberries, cream and syrup',
    width: 1200,
    height: 800,
  },
  icedTea: {
    src: icedTea,
    alt: 'A hand holding a Kopi & Treats iced lemon tea',
    width: 896,
    height: 1200,
  },
  milkshake: {
    src: milkshake,
    alt: 'Cookie milkshake in a mason jar topped with cream, marshmallows and a cookie',
    width: 840,
    height: 1200,
  },
  mochaFrappe: {
    src: mochaFrappe,
    alt: 'Mocha frappe topped with whipped cream and chocolate sauce',
    width: 1024,
    height: 1024,
  },
  treatsBox: {
    src: treatsBox,
    alt: 'Kopi & Treats boxes filled with cookies, brownies and treats',
    width: 1046,
    height: 1400,
  },
} satisfies Record<string, ContentImage>
