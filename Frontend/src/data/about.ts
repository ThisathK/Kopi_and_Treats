import type { AboutValue } from '@/types/content'

/** Copy for the About page, from the About page design. */

export const aboutHero = {
  kicker: 'a small idea, made real by family',
  title: 'Our story',
  intro: 'A family-run café in Galle, pouring kopi and baking treats for neighbours, friends and everyone in between.',
}

export const muralCaption = 'The family mural that greets you at our first branch in Galle'

export const story = {
  eyebrow: 'How it began',
  title: 'It started with a small idea',
  tagline: 'and a family who believed in it',
  lead: 'Kopi & Treats began as a simple dream: a warm little corner in Galle where good coffee and sweet treats could bring people together.',
  paragraphs: [
    'It was never meant to be anything fancy. With the whole family pitching in — testing recipes around the kitchen table, sharing ideas over endless cups of kopi and lending a hand wherever it was needed — that small idea slowly grew into something real.',
    'Our first doors opened in Galle, and before long we were welcoming friends at a second home in Dalawella. Different streets, same family, same feeling.',
    'Today, the same people who started it all are still behind the counter, still pouring your kopi and still baking the treats we are proud to share.',
  ],
}

export const values: AboutValue[] = [
  {
    title: 'Family first',
    tagline: 'where it all comes from',
    body: 'Everything we do starts with family. It is how we began, how we work together, and how we make every decision — big or small.',
    icon: 'home',
    theme: 'espresso',
  },
  {
    title: 'Treated like family',
    tagline: 'because you are',
    body: 'Whether it is your first visit or your fiftieth, we greet you the same way — with a smile, a little chat and a seat that feels like home.',
    icon: 'heart',
    theme: 'latte',
  },
  {
    title: 'Made with heart',
    tagline: 'the homely way',
    body: 'From the kopi we pour to the cakes we bake, everything is made the way we would make it for our own table: with care and without shortcuts.',
    icon: 'cup',
    theme: 'sky',
  },
]

export const promise = {
  kicker: 'our little promise',
  lines: ['Come in as a guest,', 'leave as family.'],
}

export const aboutBranchesHeading = {
  eyebrow: 'Find us in Galle',
  title: 'Two homes, one family',
  tagline: 'pop into whichever is closest',
}

export const aboutCta = {
  title: 'Pull up a chair',
  tagline: 'the kopi is on, and there is always room for one more',
}
