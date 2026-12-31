/* Page content for /acne-scar-treatment.
   Plain text only: tools/build-treatment.mjs escapes it. In headings, *text*
   marks the italic accent. Anything not listed here comes from index.html.
   After an edit, run:  node tools/build-treatment.mjs acne-scar-treatment */

/** @type {import('../../tools/build-treatment.mjs').TreatmentContent} */
export default {
  slug: 'acne-scar-treatment',

  meta: {
    title: 'Acne & Acne Scar Treatment in Kolkata | Dermatologist-Led | ESMER',
    description: 'Dermatologist-led acne and acne scar treatment off Park Street, Kolkata. Triggers assessed first, then a plan for breakouts, marks and scars. Book a consultation.'
  },

  hero: {
    h1: ['Acne & Acne Scar', 'Treatment in Kolkata,', 'Led by Dermatologists'],
    sub: 'Acne care that starts with finding the trigger. Dermatologists treat active breakouts, blackheads and hormonal acne, then plan treatment for marks and scars.',
    chips: ['Active Pimples', 'Blackheads', 'Hormonal Acne', 'Acne Scars'],
    badgeTitle: 'Dermatologist-led',
    badgeSub: 'Triggers assessed first',
    imageAlt: 'Dermatologist consultation for acne at ESMER, Kolkata'
  },

  trustDoctors: '5 WBMC-registered dermatologists',

  ribbon: [
    'Active Pimples', 'Breakouts', 'Blackheads', 'Whiteheads', 'Hormonal Acne',
    'Excess Oil', 'Clogged Pores', 'Acne Marks', 'Acne Scars', 'Uneven Texture',
    'Microneedling', 'Triggers Assessed', 'Dermatologist-Led'
  ],

  services: {
    eyebrow: 'CONCERNS',
    h2: 'Acne care, *from breakout to scar*',
    intro: 'Your plan depends on the type of acne and what triggers it. Scar treatment usually needs 4–6 sessions, depending on severity.',
    cards: [
      {
        badge: 'CONCERN',
        title: 'Active Pimples & Breakouts',
        line: 'Calming active breakouts and finding what triggers them.',
        chips: ['Inflamed acne', 'Breakouts'],
        imageAlt: 'Dermatologist consultation for acne'
      },
      {
        badge: 'CONCERN',
        title: 'Blackheads & Whiteheads',
        line: 'Clearing congested pores.',
        chips: ['Clogged pores'],
        imageAlt: 'Clear-skin close-up after pore care'
      },
      {
        badge: 'CONCERN',
        title: 'Hormonal Acne',
        line: 'For acne that keeps coming back.',
        chips: ['Recurring acne'],
        imageAlt: 'Calm consultation for hormonal acne'
      },
      {
        badge: 'CONCERN',
        title: 'Acne Scars & Marks',
        line: 'Pigmented marks and uneven texture, treated over 4–6 sessions depending on severity.',
        chips: ['Acne scars', 'Pigmented marks', 'Texture'],
        imageAlt: 'Microneedling session for acne scars'
      }
    ],
    ctaText: 'Not sure where to start? Begin with a skin and acne assessment.'
  },

  /* homepageDevice picks which homepage card (and photo) to reuse. */
  technology: {
    h2: 'The *technology* behind your treatment',
    intro: 'Each is used only after your skin is assessed, and only if it suits your type of acne or scarring.',
    cards: [
      {
        homepageDevice: 'Hydrafacial Elite',
        title: 'Clogged pores',
        device: 'Hydrafacial Elite',
        line: 'Cleanses, exfoliates and extracts congested pores.'
      },
      {
        homepageDevice: 'Microneedling',
        title: 'Acne scars & texture',
        device: 'Morpheus8 & Microneedling',
        line: 'Collagen stimulation for scars and texture, over a course of sessions.'
      },
      {
        homepageDevice: 'Hollywood Spectra',
        title: 'Post-acne marks',
        device: 'Hollywood Spectra',
        line: 'Laser care for pigmented marks left after acne.'
      }
    ]
  },

  steps: [
    'Meet a dermatologist. Talk through your acne, products and history.',
    'Acne type and triggers assessed, including hormones and routine.',
    'Medication, in-clinic treatments and timeline, before you commit.',
    'Treatment with regular reviews, adjusted as your skin responds.'
  ],

  /* Cards are copied whole from the homepage, so photo, degrees and WBMC
     number can only ever be what the homepage shows. */
  doctors: {
    intro: "Your acne plan is made by one of ESMER's dermatologists, each registered with the West Bengal Medical Council.",
    names: ['Dr Avik Ghosh', 'Dr Nisha', 'Dr Ishad Aggarwal', 'Dr Farhat Fatima', 'Dr Nidhi Jindal']
  },

  /* keepHomepageAnswer: true copies the homepage's answer to the same question. */
  faq: [
    {
      label: 'CONSULTATION & COST',
      items: [
        {
          q: 'What happens at the first consultation?',
          a: 'A dermatologist assesses your skin and type of acne, asks about triggers such as hormones, products and lifestyle, and makes a plan that is adjusted as your skin responds.'
        },
        {
          q: 'Should I stop my current skincare products?',
          a: 'Bring the products you use to your first visit. Your dermatologist reviews them and tells you what to keep or stop.'
        },
        {
          q: 'How much does acne treatment cost?',
          a: 'It depends on your plan: medication, in-clinic treatments and the number of sessions. The exact figure is given after your consultation. [Consultation fee: ₹X]'
        }
      ]
    },
    {
      label: 'TREATMENT & SAFETY',
      items: [
        {
          q: 'Can acne be completely cured?',
          a: 'Acne can usually be brought under control, but for many people it is long-term. The aim is fewer breakouts, no new scars and stable skin with maintenance.'
        },
        {
          q: 'How many sessions will I need?',
          a: 'It depends on your acne and your plan. Scar treatment usually needs 4–6 sessions, depending on severity.'
        },
        {
          q: 'Can treatment improve acne scars?',
          a: 'Yes. Scars, marks and uneven texture can be improved over a course of treatment. Improvement is gradual, and scars rarely disappear completely.'
        },
        {
          q: 'Should I pop my pimples?',
          a: 'No. Squeezing can push infection deeper and raises the risk of marks and scars. Your dermatologist can treat stubborn spots safely.'
        },
        {
          q: 'Is there any downtime with scar treatment?',
          a: 'Minimal to moderate, depending on the treatment. Your doctor tells you what to expect before you start.'
        }
      ]
    },
    {
      label: 'VISITING',
      items: [
        {
          q: 'How soon will I see a difference?',
          a: 'Improvement is gradual, over weeks rather than days. Your dermatologist reviews progress at each follow-up and adjusts the plan.'
        },
        { q: 'Where is ESMER, and when can I visit?', keepHomepageAnswer: true }
      ]
    }
  ],

  /* The sixth option, "A seasonal plan (...)", stays as the homepage has it:
     the seasonal plan buttons preselect it by its value. */
  concerns: [
    'Acne: active pimples',
    'Acne: blackheads & whiteheads',
    'Acne: hormonal or recurring',
    'Acne scars & marks',
    'Not sure, I need advice'
  ]
};
