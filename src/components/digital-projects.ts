import type { Project } from './project-data'

// Ouish uses the five final images supplied by the studio.
// Creators uses the onboarding deck cards exported from the Paper designs.
export const DIGITAL_PROJECTS: Array<Project> = [
  {
    slug: 'ouish',
    title: 'Ouish',
    client: 'Ouish',
    presentation: 'minimal',
    industry: 'Gifting & celebrations',
    focus: 'Website & digital product',
    tags: ['UI/UX', 'Web & mobile'],
    disciplines: [
      'Product strategy',
      'UI/UX design',
      'Web development',
      'Mobile development',
      'Deployment',
    ],
    shortDescription:
      'Wishlists, gifts and celebrations, brought together in one thoughtful digital experience.',
    intro:
      'A more personal way to give. Ouish brings wishlists, gifting and celebrations together, from finding the right gift to gathering the people who matter.',
    cover: {
      image: '/projects/ouish/phone-in-hand.webp',
      alt: 'A hand holding a phone with the Ouish dashboard against a blue perforated wall',
    },
    body: [
      {
        kind: 'scope',
        label: 'The project',
        items: [
          {
            title: 'The brief',
            text: 'Make creating a wishlist, sharing it and organising a celebration feel simple and personal.',
          },
          {
            title: 'Our work',
            text: 'Product strategy, UI/UX, the website and mobile experience, development and deployment. One consistent journey for hosts, guests and gift-givers.',
          },
        ],
      },
      {
        kind: 'gallery',
        images: [
          {
            image: '/projects/ouish/onboarding-introduction.webp',
            alt: 'Ouish welcome, wishlist creation and personal notes cards on a lavender background',
          },
        ],
        label: 'An open invitation',
        rationale:
          'A welcoming introduction to wishlists, gifting and personal notes, with a playful visual language that makes the first steps feel easy.',
      },
      {
        kind: 'gallery',
        images: [
          {
            image: '/projects/ouish/onboarding-sharing.webp',
            alt: 'Ouish sharing and setup-complete cards on a bright blue background',
          },
        ],
        label: 'Ready to share',
        rationale:
          'Bring a wishlist together, then share it wherever friends and family already are.',
      },
      {
        kind: 'gallery',
        images: [
          {
            image: '/projects/ouish/wishlist-phone.webp',
            alt: 'A phone displaying a personal birthday wishlist on a softly lit grey surface',
          },
        ],
        label: 'Make it yours',
        rationale:
          'Personal covers, thoughtful notes and favourite gifts. A wishlist that feels like the person behind it.',
      },
      {
        kind: 'gallery',
        images: [
          {
            image: '/projects/ouish/dashboard-laptop.webp',
            alt: 'The Ouish dashboard on a laptop resting on a green armchair',
          },
        ],
        label: 'Everything in one place',
        rationale:
          'A clear dashboard for managing wishlists and gifts, with the same familiar experience across web and mobile.',
      },
    ],
  },
  {
    slug: 'ouish-for-creators',
    title: 'Ouish for Creators',
    client: 'Ouish',
    presentation: 'minimal',
    industry: 'Creator economy',
    focus: 'Commerce & audience tools',
    tags: ['UI/UX', 'Web development'],
    disciplines: [
      'Product strategy',
      'UI/UX design',
      'Web development',
      'Responsive design',
      'Deployment',
    ],
    shortDescription:
      'A home for independent creators to sell their work, fund ideas and grow their audience.',
    intro:
      'More space to create. One place to run the business. Ouish for Creators connects digital products, crowdfunding and audience tools in a simple, considered workspace.',
    cover: {
      image: '/projects/ouish-for-creators/dashboard-imac.webp',
      alt: 'Ouish for Creators home dashboard with wallet, monthly earnings and pages on a desktop screen',
    },
    body: [
      {
        kind: 'scope',
        label: 'The project',
        items: [
          {
            title: 'The brief',
            text: 'Give independent creators a clear way to earn from their work and build lasting relationships with their supporters.',
          },
          {
            title: 'Our work',
            text: 'Product strategy, UI/UX, responsive web development and deployment. From the public storefront to the tools behind the business.',
          },
        ],
      },
      {
        kind: 'gallery',
        images: [
          {
            image: '/projects/ouish-for-creators/share-tablet.webp',
            alt: 'A creator on a tablet looking at the Ouish screen confirming their product is live and ready to share',
          },
        ],
        label: 'Ready to share',
        rationale:
          'The moment a product goes live: one link to copy, quick ways to post it, and a promo kit ready to download.',
      },
      {
        kind: 'gallery',
        images: [
          {
            image: '/projects/ouish-for-creators/sell.webp',
            alt: 'Onboarding card: Sell what you make, a musician on stage beside a product checkout',
          },
          {
            image: '/projects/ouish-for-creators/fund.webp',
            alt: 'Onboarding card: Fund your projects, an artist at work beside a live crowdfunding total',
          },
        ],
        label: 'Earn on your terms',
        rationale:
          'Products and crowdfunding each get a single, focused card, so a new creator understands every way to earn before they set anything up.',
      },
      {
        kind: 'gallery',
        images: [
          {
            image: '/projects/ouish-for-creators/tips.webp',
            alt: 'Onboarding card: Let fans say thank you, a crowd making hearts beside a tip picker',
          },
          {
            image: '/projects/ouish-for-creators/members.webp',
            alt: 'Onboarding card: Build a front-row fanbase, fans filming a creator beside membership tiers',
          },
        ],
        label: 'Closer to the fans',
        rationale:
          'Real creators sit behind live product moments, so every card shows the person and the tool working for them side by side.',
      },
      {
        kind: 'gallery',
        images: [
          {
            image: '/projects/ouish-for-creators/wish.webp',
            alt: 'Onboarding card: Let them gift you things, a podcaster beside a gift list',
          },
          {
            image: '/projects/ouish-for-creators/share.webp',
            alt: 'Onboarding card: Bring your audience together, a creator recording beside newsletter delivery stats',
          },
        ],
        label: 'One audience, one place',
        rationale:
          'Gift lists, updates and newsletters go straight to the people who care, with delivery, opens and clicks in view and no algorithm in the middle.',
      },
    ],
  },
]
