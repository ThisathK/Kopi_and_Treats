import type { GalleryPhoto } from '@/types/content'
import group from '@/assets/images/guests/group.webp'
import groupSm from '@/assets/images/guests/group-sm.webp'
import gardenCoffee from '@/assets/images/guests/garden-coffee.webp'
import gardenCoffeeSm from '@/assets/images/guests/garden-coffee-sm.webp'
import laptop from '@/assets/images/guests/laptop.webp'
import laptopSm from '@/assets/images/guests/laptop-sm.webp'
import treatsForTwo from '@/assets/images/guests/treats-for-two.webp'
import treatsForTwoSm from '@/assets/images/guests/treats-for-two-sm.webp'
import pinkIcedCoffee from '@/assets/images/guests/pink-iced-coffee.webp'
import pinkIcedCoffeeSm from '@/assets/images/guests/pink-iced-coffee-sm.webp'
import gardenDog from '@/assets/images/guests/garden-dog.webp'
import gardenDogSm from '@/assets/images/guests/garden-dog-sm.webp'
import thumbsUp from '@/assets/images/guests/thumbs-up.webp'
import thumbsUpSm from '@/assets/images/guests/thumbs-up-sm.webp'
import gardenWaffles from '@/assets/images/guests/garden-waffles.webp'
import gardenWafflesSm from '@/assets/images/guests/garden-waffles-sm.webp'
import threeFriends from '@/assets/images/guests/three-friends.webp'
import threeFriendsSm from '@/assets/images/guests/three-friends-sm.webp'
import takeaway from '@/assets/images/guests/takeaway.webp'
import takeawaySm from '@/assets/images/guests/takeaway-sm.webp'
import cakes from '@/assets/images/guests/cakes.webp'
import cakesSm from '@/assets/images/guests/cakes-sm.webp'
import coffeeDate from '@/assets/images/guests/coffee-date.webp'
import coffeeDateSm from '@/assets/images/guests/coffee-date-sm.webp'
import wafflePlate from '@/assets/images/guests/waffle-plate.webp'
import wafflePlateSm from '@/assets/images/guests/waffle-plate-sm.webp'
import windowIcedCoffee from '@/assets/images/guests/window-iced-coffee.webp'
import windowIcedCoffeeSm from '@/assets/images/guests/window-iced-coffee-sm.webp'
import yellowUmbrella from '@/assets/images/guests/yellow-umbrella.webp'
import yellowUmbrellaSm from '@/assets/images/guests/yellow-umbrella-sm.webp'
import windowChat from '@/assets/images/guests/window-chat.webp'
import windowChatSm from '@/assets/images/guests/window-chat-sm.webp'
import cupsUp from '@/assets/images/guests/cups-up.webp'
import cupsUpSm from '@/assets/images/guests/cups-up-sm.webp'
import icedTeaGarden from '@/assets/images/guests/iced-tea-garden.webp'
import icedTeaGardenSm from '@/assets/images/guests/iced-tea-garden-sm.webp'
import treatsForTwoIndoors from '@/assets/images/guests/treats-for-two-indoors.webp'
import treatsForTwoIndoorsSm from '@/assets/images/guests/treats-for-two-indoors-sm.webp'
import icedCoffeeSmile from '@/assets/images/guests/iced-coffee-smile.webp'
import icedCoffeeSmileSm from '@/assets/images/guests/iced-coffee-smile-sm.webp'
import coffeeByTheWall from '@/assets/images/guests/coffee-by-the-wall.webp'
import coffeeByTheWallSm from '@/assets/images/guests/coffee-by-the-wall-sm.webp'
import gardenTreats from '@/assets/images/guests/garden-treats.webp'
import gardenTreatsSm from '@/assets/images/guests/garden-treats-sm.webp'

/**
 * Guest photos for the gallery page (and the large tile on the home gallery).
 * Originals: Assets/Guests. Each has a 700px grid version (`thumb`) and a 1400px lightbox version (`full`).
 */
export const guestPhotos: GalleryPhoto[] = [
  {
    id: 'group',
    alt: 'A big group of friends under the yellow Kopi & Treats umbrella on the lawn',
    thumb: { src: groupSm, width: 700, height: 525 },
    full: { src: group, width: 1280, height: 960 },
  },
  {
    id: 'garden-coffee',
    alt: 'Two guests smiling over coffee at a garden table under a green umbrella',
    thumb: { src: gardenCoffeeSm, width: 700, height: 525 },
    full: { src: gardenCoffee, width: 1280, height: 960 },
  },
  {
    id: 'laptop',
    alt: 'A guest working on a laptop with a coffee at the window counter',
    thumb: { src: laptopSm, width: 525, height: 700 },
    full: { src: laptop, width: 1050, height: 1400 },
  },
  {
    id: 'treats-for-two',
    alt: 'A couple sharing treats at a wooden table inside the café',
    thumb: { src: treatsForTwoSm, width: 700, height: 525 },
    full: { src: treatsForTwo, width: 1400, height: 1050 },
  },
  {
    id: 'pink-iced-coffee',
    alt: 'A guest in a pink shirt holding an iced coffee',
    thumb: { src: pinkIcedCoffeeSm, width: 700, height: 525 },
    full: { src: pinkIcedCoffee, width: 1280, height: 960 },
  },
  {
    id: 'treats-for-two-indoors',
    alt: 'Two guests smiling over a plate of treats at a table inside the café',
    thumb: { src: treatsForTwoIndoorsSm, width: 700, height: 525 },
    full: { src: treatsForTwoIndoors, width: 1280, height: 960 },
  },
  {
    id: 'garden-dog',
    alt: 'A guest with a cup of coffee in the garden, a friendly dog beside her',
    thumb: { src: gardenDogSm, width: 700, height: 525 },
    full: { src: gardenDog, width: 1280, height: 960 },
  },
  {
    id: 'thumbs-up',
    alt: 'Two friends raising their iced coffees with a thumbs up',
    thumb: { src: thumbsUpSm, width: 700, height: 525 },
    full: { src: thumbsUp, width: 1280, height: 960 },
  },
  {
    id: 'iced-coffee-smile',
    alt: 'A guest holding up an iced coffee inside the café',
    thumb: { src: icedCoffeeSmileSm, width: 525, height: 700 },
    full: { src: icedCoffeeSmile, width: 960, height: 1280 },
  },
  {
    id: 'garden-waffles',
    alt: 'A guest relaxing in the garden with a cup of tea and waffles',
    thumb: { src: gardenWafflesSm, width: 525, height: 700 },
    full: { src: gardenWaffles, width: 960, height: 1280 },
  },
  {
    id: 'three-friends',
    alt: 'Three friends relaxing at the tables inside the café',
    thumb: { src: threeFriendsSm, width: 700, height: 525 },
    full: { src: threeFriends, width: 1400, height: 1050 },
  },
  {
    id: 'takeaway',
    alt: 'A smiling guest with a takeaway bag and two iced coffees',
    thumb: { src: takeawaySm, width: 525, height: 700 },
    full: { src: takeaway, width: 960, height: 1280 },
  },
  {
    id: 'cakes',
    alt: 'A couple with cakes and coffee at a table inside the café',
    thumb: { src: cakesSm, width: 700, height: 525 },
    full: { src: cakes, width: 1280, height: 960 },
  },
  {
    id: 'coffee-date',
    alt: 'A couple enjoying coffee at a table inside the café',
    thumb: { src: coffeeDateSm, width: 700, height: 525 },
    full: { src: coffeeDate, width: 1400, height: 1050 },
  },
  {
    id: 'coffee-by-the-wall',
    alt: 'Two guests sipping coffee at a table by the wall',
    thumb: { src: coffeeByTheWallSm, width: 700, height: 525 },
    full: { src: coffeeByTheWall, width: 1280, height: 960 },
  },
  {
    id: 'waffle-plate',
    alt: 'A couple holding up a plate of waffles',
    thumb: { src: wafflePlateSm, width: 700, height: 525 },
    full: { src: wafflePlate, width: 1280, height: 960 },
  },
  {
    id: 'window-iced-coffee',
    alt: 'A guest with an iced coffee at the window counter',
    thumb: { src: windowIcedCoffeeSm, width: 525, height: 700 },
    full: { src: windowIcedCoffee, width: 960, height: 1280 },
  },
  {
    id: 'yellow-umbrella',
    alt: 'A couple at a garden table under the yellow umbrella',
    thumb: { src: yellowUmbrellaSm, width: 700, height: 525 },
    full: { src: yellowUmbrella, width: 1280, height: 960 },
  },
  {
    id: 'garden-treats',
    alt: 'Two friends with treats and drinks at a garden table under the yellow umbrella',
    thumb: { src: gardenTreatsSm, width: 700, height: 525 },
    full: { src: gardenTreats, width: 1280, height: 960 },
  },
  {
    id: 'window-chat',
    alt: 'Two friends chatting over coffee by the window',
    thumb: { src: windowChatSm, width: 700, height: 525 },
    full: { src: windowChat, width: 1280, height: 960 },
  },
  {
    id: 'cups-up',
    alt: 'Three friends standing together with their takeaway cups',
    thumb: { src: cupsUpSm, width: 700, height: 525 },
    full: { src: cupsUp, width: 1280, height: 960 },
  },
  {
    id: 'iced-tea-garden',
    alt: 'A guest raising an iced tea in the garden',
    thumb: { src: icedTeaGardenSm, width: 700, height: 525 },
    full: { src: icedTeaGarden, width: 1280, height: 960 },
  },
]
