/** One piece of the layered cover. Sizes are relative to the stage. */
export interface StageLayer {
  src: string
  /** Set when src is a video */
  poster?: string
  frame: 'screen' | 'phone' | 'watch' | 'cutout'
  /** Place and width inside the stage */
  className: string
  /** Pixels towards the viewer */
  depth: number
}

type Span = 'full' | 'wide' | 'half' | 'narrow'

export type Media = { span?: Span; caption?: string } & (
  | {
      type: 'image'
      src: string
      alt: string
      /** Crop, as an aspect-ratio class; the image shows whole without it */
      crop?: string
      width: number
      height: number
    }
  | {
      type: 'video'
      src: string
      poster: string
      title: string
      ratio: string
    }
  | { type: 'vimeo'; id: string; hash?: string; title: string; ratio: string }
  | { type: 'phones'; items: { src: string; alt: string }[] }
  | {
      type: 'watches' | 'clips'
      items: { src: string; poster: string; name: string; text: string }[]
    }
  | { type: 'keyboards'; items: { src: string; name: string; text: string }[] }
)

export interface Project {
  slug: string
  name: string
  kind: string
  summary: string
  details: string[]
  /** Public website */
  url?: string
  /** Brand colour, used for the text, planet and vortex on dark */
  accent: string
  stage: StageLayer[]
  media: Media[]
}

const image = (name: string) => `/images/projects/${name}.webp`

const video = (name: string, ext = 'mp4') => ({
  src: `/videos/${name}.${ext}`,
  poster: `/videos/${name}.webp`
})

export const projects: Project[] = [
  {
    slug: 'besta',
    name: 'Besta',
    kind: 'Corporate website',
    summary:
      'Redesign of the corporate website, with an animated brand mascot.',
    details: [
      'Rebuilt in Next.js with dynamic component loading for faster load times, and improved on-page SEO.',
      'Custom icons, mascot variants and transparent VP9 video made in After Effects and Rive.'
    ],
    accent: '#A259FF',
    stage: [
      {
        src: image('besta-cover'),
        frame: 'screen',
        className: 'top-[2%] left-0 w-[88%]',
        depth: 0
      },
      {
        src: image('besta-benefits'),
        frame: 'screen',
        className: 'bottom-0 left-[8%] w-[42%]',
        depth: 60
      },
      {
        src: image('besta-faq'),
        frame: 'screen',
        className: 'right-0 bottom-[4%] w-[54%]',
        depth: 110
      }
    ],
    media: [
      {
        type: 'vimeo',
        id: '1206376873',
        title: 'Besta home page',
        ratio: '426 / 214',
        caption: 'Home page'
      },
      {
        type: 'vimeo',
        id: '1206379400',
        title: 'Besta careers page',
        ratio: '426 / 220',
        caption: 'Careers page'
      },
      {
        type: 'image',
        src: image('besta-benefits'),
        alt: 'Besta page with the benefits of renting a car and the mascot at the wheel',
        width: 1600,
        height: 900,
        caption: 'Benefits'
      },
      {
        type: 'image',
        src: image('besta-faq'),
        alt: 'Besta FAQ page with the mascot inviting visitors to chat',
        width: 1600,
        height: 900,
        span: 'half',
        caption: 'FAQ'
      },
      {
        type: 'image',
        src: image('besta-chat'),
        alt: 'Chat window with Besty, the assistant',
        width: 1600,
        height: 900,
        span: 'half',
        caption: 'Chat with Besty'
      }
    ]
  },
  {
    slug: 'urgegas',
    name: 'Urgegas',
    kind: 'IoT platform',
    summary:
      'Website, app and 3D ads for a smart meter that tells you how much gas is left in your tank.',
    details: [
      '3D product videos for the website and ads, from the ultrasonic reading to the installation.',
      'Animated onboarding and troubleshooting guides that help users set up and fix their devices on their own.',
      'Serial number recognition through the phone’s camera to pair devices automatically.'
    ],
    url: 'https://www.urgegas.com/es',
    accent: '#FF5A4A',
    stage: [
      {
        ...video('urgegas-tank'),
        frame: 'screen',
        className: 'top-[2%] left-0 w-[88%]',
        depth: 0
      },
      {
        src: image('urgegas-map'),
        frame: 'screen',
        className: 'bottom-0 left-[6%] w-[46%]',
        depth: 60
      },
      {
        src: image('urgegas-order'),
        frame: 'cutout',
        className: 'right-0 bottom-0 w-[42%]',
        depth: 120
      }
    ],
    media: [
      {
        type: 'video',
        ...video('urgegas-ad'),
        title: 'Fragments of the Urgegas 3D ad',
        ratio: '16 / 9',
        caption: 'Fragments of the 3D ad'
      },
      {
        type: 'video',
        ...video('urgegas-ultrasonic'),
        title: 'Ultrasonic waves measuring the gas inside a tank',
        ratio: '16 / 9',
        span: 'half',
        caption: 'How the ultrasonic meter reads the tank'
      },
      {
        type: 'video',
        ...video('urgegas-install'),
        title: 'A hand placing the meter under a gas tank',
        ratio: '16 / 9',
        span: 'half',
        caption: 'Installation guide'
      },
      {
        type: 'image',
        src: image('urgegas-web'),
        alt: 'Urgegas page for gas companies, with a 3D city and map',
        width: 1263,
        height: 800,
        caption: 'Page for gas companies'
      },
      {
        type: 'image',
        src: image('urgegas-map'),
        alt: 'Urgegas platform: 3D map with clients, trucks, plants and alerts',
        width: 1440,
        height: 836,
        span: 'wide',
        crop: 'md:aspect-auto md:h-full',
        caption: 'Operations map with live alerts'
      },
      {
        type: 'image',
        src: image('urgegas-phone'),
        alt: 'Urgegas app showing a tank at 74%',
        width: 760,
        height: 959,
        span: 'narrow',
        caption: 'App'
      },
      {
        type: 'vimeo',
        id: '1206380379',
        title: 'Urgegas voice assistant section',
        ratio: '426 / 204',
        caption: 'Voice assistant section'
      }
    ]
  },
  {
    slug: 'typgestures',
    name: 'Typgestures',
    kind: 'Android keyboard',
    summary:
      'Keyboard with round keys that replaces the space bar and delete key with gestures.',
    details: [
      'Designed in Claude Design and built in Kotlin, with suggestions, autocorrect, voice dictation and GIFs.',
      'Three layouts, seven key shapes and themes that can follow the colors of the wallpaper.',
      'Tutorial with 13 exercises, where a hand drawn in real time shows each gesture.'
    ],
    accent: '#7FD6C2',
    stage: [
      {
        ...video('typgestures-arc'),
        frame: 'phone',
        className: 'top-[9%] left-[4%] w-[27%]',
        depth: 0
      },
      {
        ...video('typgestures-glide'),
        frame: 'phone',
        className: 'top-[9%] right-[4%] w-[27%]',
        depth: 50
      },
      {
        ...video('typgestures-christmas'),
        frame: 'phone',
        className: 'top-0 left-[35%] w-[30%]',
        depth: 120
      }
    ],
    media: [
      {
        type: 'clips',
        items: [
          {
            ...video('typgestures-christmas'),
            name: 'Christmas mode',
            text: 'Snow piles up behind the letters and jumps where you type'
          },
          {
            ...video('typgestures-arc'),
            name: 'Arc',
            text: 'Curved rows that follow the reach of the thumb'
          },
          {
            ...video('typgestures-glide'),
            name: 'Glide typing',
            text: 'Slide from letter to letter and lift to write the word'
          },
          {
            ...video('typgestures-aura'),
            name: 'Aura effect',
            text: 'Keys made of light that glow when touched'
          },
          {
            ...video('typgestures-tutorial'),
            name: 'Tutorial',
            text: 'The hand shows the gesture and you repeat it below'
          }
        ]
      },
      {
        type: 'keyboards',
        items: [
          {
            src: image('typgestures-compact'),
            name: 'Compact',
            text: 'Four rows, with gestures for everything else'
          },
          {
            src: image('typgestures-full'),
            name: 'Full',
            text: 'Five rows, with a space key'
          },
          {
            src: image('typgestures-arc'),
            name: 'Arc',
            text: 'Curved rows that follow the reach of the thumb'
          },
          {
            src: image('typgestures-cookie'),
            name: 'Cookies',
            text: 'Scalloped keys, in the Sunset theme'
          },
          {
            src: image('typgestures-diamond'),
            name: 'Diamonds',
            text: 'Pointed keys, in the Lavender theme'
          },
          {
            src: image('typgestures-brick'),
            name: 'Bricks',
            text: 'Square keys on pure black, for AMOLED screens'
          },
          {
            src: image('typgestures-split'),
            name: 'Split',
            text: 'Half for each thumb, for wide screens'
          },
          {
            src: image('typgestures-floating'),
            name: 'Floating',
            text: 'A window you can move and resize'
          },
          {
            src: image('typgestures-onehand'),
            name: 'One-handed',
            text: 'Smaller and closer to one side'
          }
        ]
      }
    ]
  },
  {
    slug: 'watch-faces',
    name: 'Watch Faces',
    kind: 'Interactive concept',
    summary:
      'Collection of 16 animated watch faces, each one with its own way of drawing the time.',
    details: [
      'Designed and prototyped in Claude Design, with the seconds driving the animation.',
      'Date, rain, battery and heart rate around the edge, and more than 20 color themes.'
    ],
    accent: '#FFD84A',
    stage: [
      {
        ...video('watch-hand'),
        frame: 'watch',
        className: 'top-0 left-0 w-[45%]',
        depth: 0
      },
      {
        ...video('watch-sweater'),
        frame: 'watch',
        className: 'top-[4%] right-0 w-[43%]',
        depth: 60
      },
      {
        ...video('watch-ferrofluid'),
        frame: 'watch',
        className: 'bottom-0 left-[27%] w-[44%]',
        depth: 120
      }
    ],
    media: [
      {
        type: 'watches',
        items: [
          {
            ...video('watch-numbers'),
            name: 'Numbers',
            text: 'The current second lights up along the digits'
          },
          {
            ...video('watch-ferrofluid'),
            name: 'Ferrofluid',
            text: 'The second hand is a magnet that pulls spikes out of the liquid'
          },
          {
            ...video('watch-aura'),
            name: 'Aura',
            text: 'The light turns with the seconds and blurs the far side'
          },
          {
            ...video('watch-zen'),
            name: 'Zen garden',
            text: 'Stones rest on the sand and leave grooves around them'
          },
          {
            ...video('watch-sweater'),
            name: 'Sweater',
            text: 'The time is knitted, and a pet peeks over the collar'
          },
          {
            ...video('watch-letterflock'),
            name: 'Letterflock',
            text: 'Letters fly in to spell the time'
          },
          {
            ...video('watch-stars'),
            name: 'Stars',
            text: 'Stars appear where the digits cross a sliding grid'
          },
          {
            ...video('watch-blots'),
            name: 'Blots',
            text: 'Blots merge and split around the time'
          },
          {
            ...video('watch-hand'),
            name: 'Giant hand',
            text: 'A huge hand goes around while the time stays upright'
          },
          {
            ...video('watch-mesh'),
            name: 'Mesh',
            text: 'Beating threads that fill with color as the seconds pass'
          },
          {
            ...video('watch-rings'),
            name: 'Rings',
            text: 'A chain of rings that fills one by one'
          },
          {
            ...video('watch-circles'),
            name: 'Circles',
            text: 'Overlapping circles that get painted through the minute'
          },
          {
            ...video('watch-shadow'),
            name: 'Shadow',
            text: 'The seconds are a sun that moves the shadow of the digits'
          },
          {
            ...video('watch-fog'),
            name: 'Fogged glass',
            text: 'The time written with a finger on a wet window'
          },
          {
            ...video('watch-sticks'),
            name: 'Sticks',
            text: 'Loose sticks make way for the ones that form the time'
          },
          {
            ...video('watch-pieces'),
            name: 'Pieces',
            text: 'Cut-up digits turn until they fit together'
          }
        ]
      }
    ]
  },
  {
    slug: 'spraycare',
    name: 'SprayCare',
    kind: 'Product website & Kickstarter',
    summary:
      'Website and Kickstarter campaign for the first wristband atomizer.',
    details: [
      'Designed and developed the website and the Kickstarter page, which raised $58,639 from 798 backers, nearly 10 times its $6,000 goal.',
      'Integrated Stripe and PayPal for a secure checkout.'
    ],
    url: 'https://spray.care/',
    accent: '#4C95FF',
    stage: [
      {
        src: image('spraycare-web'),
        frame: 'screen',
        className: 'top-[2%] left-0 w-[86%]',
        depth: 0
      },
      {
        ...video('spraycare-uses'),
        frame: 'screen',
        className: 'bottom-0 left-[8%] w-[32%]',
        depth: 60
      },
      {
        src: image('spraycare-mobile'),
        frame: 'phone',
        className: 'right-[2%] bottom-0 w-[27%]',
        depth: 120
      }
    ],
    media: [
      {
        type: 'video',
        ...video('spraycare-product'),
        title:
          'SprayCare band in use on hands, a car door and a steering wheel',
        ratio: '16 / 9',
        caption: 'Product video on the home page'
      },
      {
        type: 'image',
        src: image('spraycare-parts'),
        alt: 'SprayCare band parts: power button, refill port, USB port, atomizer, LED indicator and liquid container',
        width: 960,
        height: 994,
        span: 'half',
        crop: 'aspect-square',
        caption: 'Product parts'
      },
      {
        type: 'video',
        ...video('spraycare-adapter'),
        title: 'SprayCare adapter for smartwatch straps and bags',
        ratio: '1 / 1',
        span: 'half',
        caption: 'Adapter for straps and bags'
      },
      {
        type: 'image',
        src: image('spraycare-use'),
        alt: 'Person spraying their hand with the SprayCare band',
        width: 1400,
        height: 788
      }
    ]
  },
  {
    slug: 'mayan-cash',
    name: 'Mayan Cash',
    kind: 'Fintech app & landing page',
    summary: 'App to send money and cryptocurrencies.',
    details: [
      'Built under the Stellar Community Fund program.',
      'Landing page optimized for SEO, with Lottie animations and a Blender video exported in multiple formats for faster loading.',
      'English and Spanish versions with automatic language detection.'
    ],
    accent: '#0FD69B',
    stage: [
      {
        src: image('mayan-cash-cover'),
        frame: 'screen',
        className: 'top-[4%] left-0 w-[86%]',
        depth: 0
      },
      {
        src: image('mayan-cash-app-4'),
        frame: 'phone',
        className: 'right-[25%] bottom-[2%] w-[24%]',
        depth: 60
      },
      {
        src: image('mayan-cash-app-1'),
        frame: 'phone',
        className: 'right-0 bottom-0 w-[27%]',
        depth: 120
      }
    ],
    media: [
      {
        type: 'vimeo',
        id: '703146955',
        hash: 'c03a36dd1f',
        title: 'Mayan Cash landing page',
        ratio: '426 / 202',
        caption: 'Landing page'
      },
      {
        type: 'phones',
        items: [
          { src: image('mayan-cash-app-1'), alt: 'Welcome screen' },
          { src: image('mayan-cash-app-2'), alt: 'Sign up: name' },
          { src: image('mayan-cash-app-3'), alt: 'Recovery phrase' },
          { src: image('mayan-cash-app-4'), alt: 'QR code to receive money' }
        ],
        caption: 'App: from sign up to receiving money'
      },
      {
        type: 'image',
        src: image('mayan-cash-web'),
        alt: 'Mayan Cash landing page, first sections',
        width: 816,
        height: 1389,
        span: 'half',
        crop: 'aspect-4/5'
      },
      {
        type: 'image',
        src: image('mayan-cash-web-2'),
        alt: 'Mayan Cash landing page, security and early access',
        width: 816,
        height: 1125,
        span: 'half',
        crop: 'aspect-4/5'
      }
    ]
  },
  {
    slug: 'factura-ya',
    name: 'Factura ya!',
    kind: 'Invoicing app & landing page',
    summary: 'App to issue Mexican electronic invoices (CFDI) from your phone.',
    details: [
      'Landing page with the features, how it works and prices.',
      'App screens to create invoices, manage clients and track the monthly billing goal.'
    ],
    accent: '#FF8A4C',
    stage: [
      {
        src: image('factura-ya-web'),
        frame: 'screen',
        className: 'top-[4%] left-0 w-[92%]',
        depth: 0
      },
      {
        src: image('factura-ya-app-2'),
        frame: 'phone',
        className: 'right-[26%] bottom-[2%] w-[24%]',
        depth: 60
      },
      {
        src: image('factura-ya-app-3'),
        frame: 'phone',
        className: 'right-0 bottom-0 w-[27%]',
        depth: 120
      }
    ],
    media: [
      {
        type: 'image',
        src: image('factura-ya-web'),
        alt: 'Factura ya! landing page',
        width: 1600,
        height: 821,
        caption: 'Landing page'
      },
      {
        type: 'phones',
        items: [
          { src: image('factura-ya-app-1'), alt: 'Welcome screen' },
          { src: image('factura-ya-app-2'), alt: 'Recent invoices' },
          { src: image('factura-ya-app-3'), alt: 'Balance and latest invoices' }
        ],
        caption: 'App: welcome, invoices and balance'
      },
      {
        type: 'image',
        src: image('factura-ya-features'),
        alt: 'Features of Factura ya!',
        width: 1200,
        height: 1089,
        span: 'half',
        crop: 'aspect-3/2',
        caption: 'Features'
      },
      {
        type: 'image',
        src: image('factura-ya-prices'),
        alt: 'App download section with the prices of the invoicing credits',
        width: 1200,
        height: 802,
        span: 'half',
        crop: 'aspect-3/2',
        caption: 'Download and prices'
      }
    ]
  },
  {
    slug: 'cuidamed',
    name: 'CuidaMED',
    kind: 'Health platform',
    summary:
      'Platform and bracelet that give doctors and first responders key medical information in an emergency.',
    details: [
      'Website and store for the bracelet, plus the medical profile where users record their health data and emergency contacts.'
    ],
    accent: '#7477FF',
    stage: [
      {
        src: image('cuidamed-web'),
        frame: 'screen',
        className: 'top-[8%] left-0 w-[92%]',
        depth: 0
      },
      {
        src: image('cuidamed-dashboard'),
        frame: 'screen',
        className: 'bottom-[2%] left-[4%] w-[56%]',
        depth: 60
      },
      {
        src: image('cuidamed-how'),
        frame: 'screen',
        className: 'right-0 bottom-0 w-[34%]',
        depth: 110
      }
    ],
    media: [
      {
        type: 'image',
        src: image('cuidamed-web'),
        alt: 'CuidaMED home page',
        width: 1440,
        height: 743,
        caption: 'Home page'
      },
      {
        type: 'image',
        src: image('cuidamed-dashboard'),
        alt: 'CuidaMED medical data panel: weight, blood type, allergies and height',
        width: 1600,
        height: 800,
        caption: 'Medical data panel'
      },
      {
        type: 'image',
        src: image('cuidamed-how'),
        alt: 'How CuidaMED works',
        width: 835,
        height: 1120,
        span: 'half',
        crop: 'aspect-3/4',
        caption: 'How it works'
      },
      {
        type: 'image',
        src: image('cuidamed-benefits'),
        alt: 'Benefits of the CuidaMED bracelet',
        width: 835,
        height: 1515,
        span: 'half',
        crop: 'aspect-3/4',
        caption: 'Benefits'
      },
      {
        type: 'image',
        src: image('cuidamed-profile'),
        alt: 'Medical profile screens: general data, conditions and contacts',
        width: 1920,
        height: 1240,
        caption: 'Medical profile'
      }
    ]
  },
  {
    slug: 'novum',
    name: 'Novum',
    kind: 'Finance platform',
    summary:
      'Platform that helps small businesses understand their cash flow from day one.',
    details: [
      'Landing page that explains the problem and the product.',
      'Panel for desktop and mobile to record future income, with payment method, status and dates.'
    ],
    accent: '#00D238',
    stage: [
      {
        src: image('novum-web'),
        frame: 'screen',
        className: 'top-[4%] left-0 w-[92%]',
        depth: 0
      },
      {
        src: image('novum-dashboard'),
        frame: 'screen',
        className: 'bottom-[2%] left-[6%] w-[58%]',
        depth: 60
      },
      {
        src: image('novum-app'),
        frame: 'phone',
        className: 'right-0 bottom-0 w-[27%]',
        depth: 120
      }
    ],
    media: [
      {
        type: 'image',
        src: image('novum-web'),
        alt: 'Novum landing page',
        width: 1600,
        height: 808,
        caption: 'Landing page'
      },
      {
        type: 'image',
        src: image('novum-mockup'),
        alt: 'Novum on a phone, with the list of future income',
        width: 1920,
        height: 952,
        caption: 'Mobile version'
      },
      {
        type: 'image',
        src: image('novum-dashboard'),
        alt: 'Novum panel with the table of future income',
        width: 1600,
        height: 938,
        caption: 'Future income panel'
      },
      {
        type: 'image',
        src: image('novum-about'),
        alt: 'Novum landing page section about the product',
        width: 1600,
        height: 739,
        caption: 'Product section'
      }
    ]
  },
  {
    slug: 'nodeschool-tabasco',
    name: 'NodeSchool Tabasco',
    kind: 'Community website',
    summary: 'Landing page for the NodeSchool Tabasco community.',
    details: ['Upcoming and past events, mentors, organizers and contact.'],
    accent: '#FFF200',
    stage: [
      {
        src: image('nodeschool-web'),
        frame: 'screen',
        className: 'top-[6%] left-0 w-[86%]',
        depth: 0
      },
      {
        src: image('nodeschool-contact'),
        frame: 'screen',
        className: 'bottom-[4%] left-[6%] w-[48%]',
        depth: 60
      },
      {
        src: image('nodeschool-event'),
        frame: 'screen',
        className: 'right-0 bottom-0 w-[36%]',
        depth: 120
      }
    ],
    media: [
      {
        type: 'image',
        src: image('nodeschool-web'),
        alt: 'NodeSchool Tabasco home page',
        width: 1069,
        height: 632,
        caption: 'Home page'
      },
      {
        type: 'image',
        src: image('nodeschool'),
        alt: 'All the sections of the NodeSchool Tabasco landing page',
        width: 1920,
        height: 1668,
        caption: 'All sections'
      }
    ]
  },
  {
    slug: 'green-scrapp',
    name: 'Green Scrapp',
    kind: 'Marketplace app',
    summary: 'App for recycling and selling mobile device and computer parts.',
    details: [
      'Landing page and mobile app: sign in, parts catalog, inventory and product detail.'
    ],
    accent: '#2BD42B',
    stage: [
      {
        src: image('green-scrapp-web'),
        frame: 'screen',
        className: 'top-[8%] left-0 w-[92%]',
        depth: 0
      },
      {
        src: image('green-scrapp-app-2'),
        frame: 'phone',
        className: 'right-[27%] bottom-[2%] w-[23%]',
        depth: 60
      },
      {
        src: image('green-scrapp-app-4'),
        frame: 'phone',
        className: 'right-[1%] bottom-0 w-[26%]',
        depth: 120
      }
    ],
    media: [
      {
        type: 'image',
        src: image('green-scrapp-web'),
        alt: 'Green Scrapp landing page',
        width: 1440,
        height: 743,
        caption: 'Landing page'
      },
      {
        type: 'phones',
        items: [
          { src: image('green-scrapp-app-1'), alt: 'Sign in' },
          { src: image('green-scrapp-app-2'), alt: 'Parts catalog' },
          { src: image('green-scrapp-app-3'), alt: 'Repair shop panel' },
          { src: image('green-scrapp-app-4'), alt: 'Product detail' }
        ],
        caption: 'App: sign in, catalog, shop panel and product'
      }
    ]
  }
]

export function nextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug)
  return projects[(index + 1) % projects.length]
}
