import type { ImageRef, Project, ProjectMediaBlock } from './project-data'

// Original artwork downloaded from Alex Adeiza / Portfolio / Brand Design:
// https://www.playbook.com/pike/DZ7zyouiApKiwWcKAQcL4PVK
// Briefs draw on the supplied artwork and the studio's confirmed delivery scope.
// Project dates are omitted where unknown.
const asset = (
  slug: string,
  name: string,
  alt: string,
  color?: string,
  padded?: boolean,
): ImageRef => ({
  image: `/projects/${slug}/${name}.${slug === 'audiohut' ? 'svg' : 'webp'}`,
  alt,
  color,
  padded,
})
const gallery = (
  label: string,
  rationale: string,
  images: Array<ImageRef>,
): ProjectMediaBlock => ({
  kind: 'gallery',
  label,
  rationale,
  images,
})

export const BRAND_PROJECTS: Array<Project> = [
  {
    slug: 'cibo',
    title: 'Cibo',
    client: 'Cibo',
    industry: 'Food & grocery',
    disciplines: ['Brand identity', 'Art direction', 'Social design'],
    shortDescription:
      'An earthy, inviting identity that puts good food at the centre of everyday life.',
    intro:
      'Create a fresh, approachable identity for Cibo, a food and grocery brand. A simple wordmark, earthy greens and warm neutrals sit alongside close-up ingredient photography, keeping the food at the heart of the story.',
    cover: asset(
      'cibo',
      'cover',
      'Cibo wordmark over fresh green and yellow fruit',
    ),
    body: [
      gallery(
        'Rooted in the everyday',
        'Grains, fruit and fields give the identity a natural visual language. The white wordmark stays clear across richly textured photography.',
        [
          asset('cibo', 'grain', 'Cibo wordmark over a sack of rice'),
          asset('cibo', 'field', 'Cibo wordmark over a green field'),
        ],
      ),
      gallery(
        'A palette from the pantry',
        'Olive and clay bring warmth to the quieter brand moments, while the campaign layouts give product photography room to lead.',
        [
          asset('cibo', 'olive', 'Cibo white wordmark on olive green'),
          asset('cibo', 'clay', 'Cibo white wordmark on warm clay'),
          asset(
            'cibo',
            'campaign',
            'Cibo dry-food campaign with a sack of corn',
          ),
        ],
      ),
    ],
  },
  {
    slug: 'subpal',
    title: 'SubPal',
    client: 'SubPal',
    industry: 'Digital products',
    focus: 'Brand, web & mobile',
    tags: ['Brand identity', 'UI/UX', 'Web & mobile'],
    disciplines: [
      'Brand identity',
      'UI/UX design',
      'Web development',
      'Mobile app development',
      'App store deployment',
      'Social design',
    ],
    shortDescription:
      'A subscription-sharing brand, website and mobile app, designed and built from the first screens through to app store launch.',
    intro:
      'Make sharing and managing subscriptions simple. We created SubPal’s brand identity, designed the user experience and interfaces, and built the website and mobile app. Our work carried the product through development, deployment and release to the app stores, supported by a consistent visual language for launch communications.',
    cover: asset(
      'subpal',
      'cover',
      'SubPal app on a phone between the words Share and the fun',
      '#ffffff',
    ),
    body: [
      {
        kind: 'pair',
        primary: asset(
          'subpal',
          'streaming-at-home',
          'A television showing Netflix in a blue-lit living room',
        ),
        secondary: asset(
          'subpal',
          'friends-sharing',
          'Three friends enjoying a moment together with their phones',
        ),
        label: 'Good things, shared',
        rationale:
          'From a quiet night in to catching up with friends, the photography connects SubPal to the everyday moments that make sharing worthwhile.',
      },
      gallery(
        'Designed and built for sharing',
        'Our UI/UX and development work brought subscription sharing and management into one product experience. Clear screens help people see their subscriptions, share costs and keep track of their plans.',
        [
          asset('subpal', 'cover', 'SubPal light app presentation'),
          asset(
            'subpal',
            'split',
            'SubPal dark subscription-sharing presentation',
          ),
        ],
      ),
      gallery(
        'Made for everyday sharing',
        'The social series brings people and product together, using the same short message across lifestyle imagery and a step-by-step app introduction.',
        [
          asset(
            'subpal',
            'campaign-1',
            'SubPal campaign with a man using his phone',
          ),
          asset(
            'subpal',
            'campaign-2',
            'SubPal campaign with a woman using her phone',
          ),
          asset(
            'subpal',
            'campaign-3',
            'SubPal account and subscription introduction',
          ),
        ],
      ),
      gallery(
        'More of what you enjoy',
        'Films, favourite shows and time together. Warm, expressive photography keeps the story focused on the people behind each subscription.',
        [
          asset(
            'subpal',
            'cinema-together',
            'Two people smiling as they watch a film at the cinema',
          ),
          asset(
            'subpal',
            'laptop-entertainment',
            'A man using a laptop against a purple and blue studio backdrop',
          ),
        ],
      ),
    ],
  },
  {
    slug: 'gospel-talmid',
    title: 'Gospel Talmid',
    client: 'Gospel Talmid',
    industry: 'Faith & community',
    disciplines: ['Brand identity', 'Visual system', 'Merchandise'],
    shortDescription:
      'A considered identity for faith and learning, carried from a distinctive crest to everyday objects.',
    intro:
      'Build a recognisable identity for Gospel Talmid around faith, learning and community. A book-and-leaf crest, traditional typography and a deep blue and green palette form a system for stationery and merchandise.',
    cover: asset(
      'gospel-talmid',
      'cover',
      'Gospel Talmid deep blue embossed notebooks',
    ),
    body: [
      gallery(
        'A symbol for learning',
        'The crest brings an open book, a leaf and a small star into one mark. The typography and colour system give it a consistent setting.',
        [
          asset(
            'gospel-talmid',
            'identity',
            'Gospel Talmid crest and wordmark on deep blue',
          ),
          asset(
            'gospel-talmid',
            'system',
            'Gospel Talmid typography, colours and crest variations',
          ),
        ],
      ),
      gallery(
        'An identity to carry',
        'From a small badge to clothing, the crest works on its own or alongside the name, keeping the applications connected.',
        [
          asset(
            'gospel-talmid',
            'badge',
            'Gospel Talmid enamel badge in a metal tin',
          ),
          asset('gospel-talmid', 'shirt', 'Gospel Talmid blue branded T-shirt'),
          asset(
            'gospel-talmid',
            'sweatshirt',
            'Gospel Talmid green embroidered sweatshirt',
          ),
        ],
      ),
    ],
  },
  {
    slug: 'mulla-africa',
    title: 'Mulla Africa',
    client: 'Mulla Africa',
    industry: 'Fintech',
    focus: 'Brand, product, security & support',
    tags: ['Brand identity', 'Mobile & web', 'Security'],
    disciplines: [
      'Brand identity',
      'UI/UX design',
      'Mobile app development',
      'Web admin dashboard',
      'Website development',
      'Security testing',
      'App store deployment',
      'Long-term management',
      'Campaign design',
      'Merchandise',
    ],
    shortDescription:
      'End-to-end partner for a fintech: brand, UI/UX, mobile apps, an admin dashboard and security testing, with ongoing management and regular product updates.',
    intro:
      'Mulla Africa set out to make everyday money simple: paying bills, sending, saving and investing from one app. We have been with the product from the first sketch of its identity to the version in people’s pockets today. We designed the brand and the full user experience, built the mobile apps and the web admin dashboard the team runs the business from, tested the platform against fintech security expectations with our own penetration testing tools, and continue to manage it, shipping regular quality of life improvements based on how people actually use it.',
    cover: {
      image: '/projects/mulla-africa/cover.webp',
      alt: 'Animated Mulla logo: the pixel symbol and wordmark in mint on forest green',
      layout: 'mulla',
    },
    body: [
      {
        kind: 'scope',
        label: 'What we delivered',
        items: [
          {
            title: 'Brand identity',
            text: 'A modular pixel symbol and confident wordmark, a forest green and mint palette, and a friendly voice that makes money feel approachable. The system was built to scale from an app icon to campaign billboards and merchandise.',
          },
          {
            title: 'UI/UX design',
            text: 'Research-led flows for paying bills, sending, saving and investing, designed so every step is clear and every important detail can be scanned in a glance. Account details, receipts and references are one tap from being copied or shared.',
          },
          {
            title: 'Mobile apps',
            text: 'We developed the Mulla mobile app and took it through testing, deployment and release on the app stores, turning the designs into a fast, dependable product people use every day.',
          },
          {
            title: 'Web admin dashboard',
            text: 'A secure web dashboard for the Mulla team to manage the business: overseeing users and transactions, handling support, and keeping operations running smoothly behind the app.',
          },
          {
            title: 'Security testing',
            text: 'Before and after launch, we tested the platform with our own penetration testing tools, assessing it against the security criteria a fintech product is expected to meet and closing gaps before they could become problems.',
          },
          {
            title: 'Long-term management',
            text: 'We continue to look after the platform: monitoring, maintenance, releases and app store updates, so the Mulla team can focus on growing the business instead of running the technology.',
          },
          {
            title: 'Quality of life updates',
            text: 'Launch was the beginning. We ship periodic improvements shaped by real usage and customer feedback, refining flows, smoothing rough edges and adding the small touches that make the app better to use over time.',
          },
        ],
      },
      gallery(
        'From identity to working product',
        'The modular symbol and green palette carry through every interface we designed and built. The same system runs from the app icon to payment confirmations and the Pay, Send, Save and Invest campaign, so the brand and the product feel like one thing.',
        [
          asset(
            'mulla-africa',
            'symbol',
            'Mulla modular white symbol on black',
          ),
          asset(
            'mulla-africa',
            'payments',
            'Mulla green payment confirmation screen',
          ),
          asset(
            'mulla-africa',
            'campaign',
            'Mulla Pay, Send, Save, and Invest campaign',
          ),
        ],
      ),
      gallery(
        'Designed down to the details',
        'Everyday moments get the same care as the brand. Account details and bill receipts keep the key information easy to scan, with one-tap copy for account numbers, tokens and references.',
        [
          asset(
            'mulla-africa',
            'account-details',
            'Mulla account details card showing bank, account name and account number with a copy button',
          ),
          asset(
            'mulla-africa',
            'bill-receipt',
            'Mulla electricity bill receipt with amount, cashback, token, date and references',
          ),
        ],
      ),
      gallery(
        'Out in the world',
        'Tall formats put the identity to work. The banner stacks the wordmark over the pixel symbol in mint on forest green, while the poster pairs a scannable QR code with a single line: the app for your greens.',
        [
          asset(
            'mulla-africa',
            'banner',
            'Vertical Mulla banner with the mint wordmark and pixel symbol on forest green',
          ),
          asset(
            'mulla-africa',
            'poster',
            'Mulla poster with a QR code, the line The app for your greens, and outlined currency symbols',
          ),
        ],
      ),
      gallery(
        'Beyond the screen',
        'A small chest wordmark carries the identity across black, forest green and mint merchandise.',
        [
          asset('mulla-africa', 'black-shirt', 'Mulla black branded T-shirt'),
          asset(
            'mulla-africa',
            'green-shirt',
            'Mulla forest green branded T-shirt',
          ),
        ],
      ),
    ],
  },
  {
    slug: 'lumiluxe',
    title: 'LumiLuxe',
    client: 'LumiLuxe',
    industry: 'Creative equipment',
    disciplines: ['Brand identity', 'Logo design', 'Visual system'],
    shortDescription:
      'A precise, understated identity for professional lighting and the people behind the shot.',
    intro:
      'Create an identity for a professional lighting brand that supports image makers. LumiLuxe combines a compact light-inspired symbol with a spaced wordmark and a restrained monochrome presentation, letting the studio environment tell the story.',
    cover: asset(
      'lumiluxe',
      'cover',
      'LumiLuxe identity over a professional photography studio',
    ),
    body: [
      gallery(
        'Light, reduced to a mark',
        'The compact symbol and geometric lettering give LumiLuxe a technical character. The identity stays quiet and legible against dark backgrounds.',
        [
          asset(
            'lumiluxe',
            'identity',
            'LumiLuxe symbol and wordmark on charcoal',
          ),
        ],
      ),
      gallery(
        'In its element',
        'A split studio composition shows the wordmark in a plain setting and alongside the lighting equipment it represents.',
        [
          asset(
            'lumiluxe',
            'studio',
            'LumiLuxe black and photography studio identity pairing',
          ),
        ],
      ),
    ],
  },
  {
    slug: 'sofa-doors',
    title: 'Sofa Doors',
    client: 'Sofa Doors',
    industry: 'Home & interiors',
    disciplines: ['Brand identity', 'Logo design', 'Visual system'],
    shortDescription:
      'An architectural monogram and a warm, confident identity that opens up a world of possibilities.',
    intro:
      'Develop a clear identity for Sofa Doors around the idea of opening your world. An interlocking, door-like monogram pairs with a bold wordmark, warm terracotta and straightforward black-and-white variations.',
    cover: asset(
      'sofa-doors',
      'cover',
      'Sofa Doors white architectural monogram on terracotta',
    ),
    body: [
      gallery(
        'Open your world',
        'The full signature brings the monogram, name and tagline together. Its horizontal construction gives each element a clear role.',
        [
          asset(
            'sofa-doors',
            'identity',
            'Sofa Doors complete identity with Open your world tagline',
          ),
        ],
      ),
      gallery(
        'One mark, two expressions',
        'Terracotta adds warmth; black brings contrast. The same interlocking symbol holds the identity together in both settings.',
        [
          asset('sofa-doors', 'cover', 'Sofa Doors monogram on terracotta'),
          asset('sofa-doors', 'dark', 'Sofa Doors monogram on black'),
        ],
      ),
    ],
  },
  {
    slug: 'lucerna',
    title: 'Lucerna',
    client: 'Lucerna',
    industry: 'Consulting & community',
    disciplines: ['Brand identity', 'Visual system', 'Merchandise'],
    shortDescription:
      'A guiding light for a community of faith-based entrepreneurs, expressed through a quiet, timeless identity.',
    intro:
      'Shape an identity for Lucerna, a community and consultancy supporting faith-based entrepreneurs. A flame held within an arched symbol expresses guidance and connection, paired with a serif wordmark and a restrained black and silver palette.',
    cover: asset('lucerna', 'cover', 'Lucerna silver serif wordmark on black'),
    body: [
      gallery(
        'A guiding light',
        'The flame is the centre of the symbol. Surrounding lines frame it as a shared point of focus for a community of entrepreneurs.',
        [
          asset(
            'lucerna',
            'symbol',
            'Lucerna silver flame and arch symbol on black',
          ),
        ],
      ),
      gallery(
        'Quietly consistent',
        'Small, carefully placed marks carry the identity across working tools and everyday objects.',
        [
          asset('lucerna', 'book', 'Lucerna black notebook'),
          asset('lucerna', 'laptop', 'Lucerna branded laptop'),
          asset('lucerna', 'mug', 'Lucerna black mug'),
        ],
      ),
    ],
  },
  {
    slug: 'video-therapy',
    title: 'Video Therapy',
    client: 'Video Therapy',
    industry: 'Film & media',
    disciplines: ['Brand identity', 'Logo design', 'Art direction'],
    shortDescription:
      'A characterful camera symbol for a modern videography and social content brand.',
    intro:
      'Give Video Therapy a distinctive identity for its videography and social media content work. A simplified camera-and-tripod symbol balances a playful silhouette with clean typography, supported by charcoal and a warm orange accent.',
    cover: asset(
      'video-therapy',
      'cover',
      'Video Therapy camera symbol over a filming setup',
    ),
    body: [
      gallery(
        'A camera with character',
        'The compact symbol takes its cue from early cameras and tripods, simplifying that silhouette into a memorable mark.',
        [
          asset(
            'video-therapy',
            'inspiration',
            'Historical camera reference from the Video Therapy identity presentation',
          ),
        ],
      ),
      gallery(
        'A clear signature',
        'The stacked wordmark and camera symbol work together in both the warm colour treatment and the quieter charcoal version.',
        [
          asset(
            'video-therapy',
            'identity',
            'Video Therapy white logo on warm orange',
          ),
          asset(
            'video-therapy',
            'dark',
            'Video Therapy white logo on charcoal',
          ),
        ],
      ),
    ],
  },
  {
    slug: 'chisom-onwuegbu',
    title: 'Chisom Onwuegbu',
    client: 'Chisom Faith',
    industry: 'Writing & editorial',
    disciplines: ['Personal identity', 'Logo design', 'Social design'],
    shortDescription:
      'A warm editorial identity for Chisom Faith, made for thoughtful writing and personal connection.',
    intro:
      'Create a personal identity for Chisom Onwuegbu’s writing under the name Chisom Faith. An italic initial mark, soft peach and terracotta tones, and editorial typography bring a personal voice to newsletter and article promotions.',
    cover: {
      ...asset('chisom-onwuegbu', 'cover', 'Chisom Faith italic cf. monogram'),
      layout: 'logo',
      color: '#fce3dd',
    },
    body: [
      gallery(
        'A personal signature',
        'A circular initial mark and a serif wordmark keep the identity intimate and recognisable.',
        [
          asset(
            'chisom-onwuegbu',
            'wordmark',
            'Chisom Faith peach wordmark and circular monogram',
            '#fff8f4',
            true,
          ),
        ],
      ),
      gallery(
        'Room for the writing',
        'Newsletter and article layouts pair clear headlines with the warm palette, giving the writing a consistent visual introduction.',
        [
          asset(
            'chisom-onwuegbu',
            'newsletter',
            'Chisom Faith newsletter subscription design',
          ),
          asset(
            'chisom-onwuegbu',
            'articles',
            'Chisom Faith latest articles design',
          ),
        ],
      ),
    ],
  },
  {
    slug: 'wildfire-productions',
    title: 'Wildfire Productions',
    client: 'Wildfire',
    industry: 'Music & entertainment',
    disciplines: ['Brand identity', 'Lettering', 'Visual exploration'],
    shortDescription:
      'Expressive lettering and bold colour for a music and production identity with plenty of energy.',
    intro:
      'Explore a high-energy identity for Wildfire across music and production. Expressive brush lettering and a vivid red treatment lead the presentation, alongside a tree-and-flame direction that explores another side of the name.',
    cover: asset(
      'wildfire-productions',
      'cover',
      'Wildfire Music white brush wordmark on bright red',
    ),
    body: [
      gallery(
        'Energy in the lettering',
        'The brush-style wordmark gives the name movement, with a straightforward descriptor for the production identity.',
        [
          asset(
            'wildfire-productions',
            'productions',
            'Wildfire Productions black brush wordmark',
            '#f4f3ef',
            true,
          ),
        ],
      ),
      gallery(
        'Exploring the name',
        'An alternate tree-and-flame symbol connects the name with growth and fire. Magenta, orange and monochrome treatments show the range of the exploration.',
        [
          asset(
            'wildfire-productions',
            'music',
            'Wildfire Music tree-and-flame identity on magenta',
          ),
          asset(
            'wildfire-productions',
            'system',
            'Wildfire tree-and-flame colour explorations',
          ),
        ],
      ),
    ],
  },
  {
    slug: 'philip-dada-jr',
    title: 'Philip Dada Jr',
    client: 'Philip Dada Jr',
    industry: 'Personal brand',
    disciplines: ['Personal identity', 'Monogram', 'Typography'],
    shortDescription:
      'A refined personal signature, pairing an interlocking monogram with expressive script lettering.',
    intro:
      'Develop a personal identity for Philip Dada Jr with a classic, understated character. An interlocking initial monogram and a flowing script signature work together in a simple black-and-white system.',
    cover: asset(
      'philip-dada-jr',
      'cover',
      'Philip Dada Jr white monogram and script signature on black',
    ),
    body: [
      gallery(
        'Two parts, one signature',
        'The initials create a compact standalone mark, while the script lettering gives the full name a more personal expression.',
        [
          asset(
            'philip-dada-jr',
            'monogram',
            'Philip Dada Jr interlocking initial monogram',
          ),
          asset(
            'philip-dada-jr',
            'signature',
            'Philip Dada Jr script wordmark',
          ),
        ],
      ),
      gallery(
        'The complete identity',
        'A vertically stacked signature brings the two elements together, with generous space and a restrained monochrome treatment.',
        [
          asset(
            'philip-dada-jr',
            'identity',
            'Philip Dada Jr complete black signature on white',
          ),
        ],
      ),
    ],
  },
  {
    slug: 'audiohut',
    title: 'AudioHut',
    client: 'AudioHut',
    industry: 'Audio',
    disciplines: ['Brand identity', 'Logo design', 'Icon design'],
    shortDescription:
      'A compact audio identity with a bright cyan symbol and an easygoing wordmark.',
    intro:
      'Create a simple, recognisable logo for AudioHut. A cyan arch and triangular form suggest both headphones and a shelter, paired with a rounded lowercase wordmark and standalone icon variations.',
    cover: {
      ...asset(
        'audiohut',
        'cover',
        'AudioHut cyan symbol and black lowercase wordmark',
      ),
      layout: 'logo',
      color: '#f5f5f2',
    },
    body: [
      gallery(
        'Sound meets shelter',
        'The arch and triangle bring the two parts of the name into one compact symbol. Cyan gives the mark a clear accent against neutral backgrounds.',
        [
          asset(
            'audiohut',
            'symbol',
            'AudioHut cyan headphone and triangular symbol',
            '#f5f5f2',
            true,
          ),
        ],
      ),
      gallery(
        'Small but recognisable',
        'Standalone icon variations keep the core geometry intact for smaller brand moments.',
        [
          asset(
            'audiohut',
            'symbol-3',
            'AudioHut alternate icon treatment',
            '#eceeed',
            true,
          ),
          asset(
            'audiohut',
            'symbol-4',
            'AudioHut alternate compact icon',
            '#f5f5f2',
            true,
          ),
        ],
      ),
    ],
  },
]
