/*
  ANCA giving campaign: settings file.
  This is the only file you normally edit. Save it, upload it to GitHub, and the page updates.
  Dates are YYYY-MM-DD and follow the timezone below.
  Anything left empty ('') is hidden on the live page and flagged on the draft page.
*/
window.CAMPAIGN = {

  campaignId: 'yearend-2026',

  // 'draft' shows a review ribbon and a setup checklist. 'live' removes both.
  status: 'live',

  timezone: 'America/Los_Angeles',

  org: {
    name: 'ANCA Redlands',
    tagline: 'Accelerate Neighborhood Climate Action',
    home: 'https://www.ancaredlands.org',
    contactEmail: '',      // used by the leadership gift button. Leave empty to hide it.
    mailingAddress: '',    // one line, used for the "give by check" note. Leave empty to hide.
    social: {
      facebook: 'https://www.facebook.com/ancaredlands',
      instagram: 'https://www.instagram.com/ancaredlands/',
      linkedin: ''
    }
  },

  // Flip these to true as each item is approved. Draft mode lists what is still open.
  approved: { theme: false, need: true, tax: false, programs: true },   // need and programs use Linda's draft copy. Tax wording is not on the page; add it only after the CPA confirms.,

  // Placeholder theme (Linda's suggestion). Milan decides the final wording.
  theme: {
    headline: 'Give the Gift of a Resilient Future',
    subline: 'For the Redlands we love\nFor the generations to come'
  },

  // Zeffy form addresses. Paste each full link. Empty means the button is hidden on the live page.
  forms: {
    yearEnd:       { url: 'https://www.zeffy.com/en-US/donation-form/give-today-16' },   // year-end & single gift form
    givingTuesday: { url: 'https://www.zeffy.com/en-US/donation-form/give-today-16' },   // Giving Tuesday (Dec 1)
    climateHero:   { url: 'https://www.zeffy.com/en-US/donation-form/join-the-movement-for-a-climate-resilient-future' },   // Climate Heroes monthly form
    guardian:      { url: 'https://www.zeffy.com/en-US/donation-form/anca-guardian' }    // ANCA Guardian leadership gift ($1,000+)
  },

  // Which form the main button uses, by date. The first matching row wins.
  phases: [
    { id: 'givingTuesday', from: '2026-12-01', to: '2026-12-01', form: 'givingTuesday', tag: 'Giving Tuesday', button: 'Give on Giving Tuesday' },
    { id: 'afterCampaign', from: '2027-01-01', to: '2099-12-31', form: 'climateHero',   tag: 'Thank you',      button: 'Become a Climate Hero' },
    { id: 'yearEnd',       from: '2000-01-01', to: '2099-12-31', form: 'yearEnd',       tag: 'Year-end campaign', button: 'Give today' }
  ],

  // Small line under the main button. Leave empty to hide.
  heroNote: '',

  // Photo on the right of the top banner. Put the file in assets/ and set image. Leave image empty for a text-only banner.
  // credit: a short line shown under the photo (needed for most Creative Commons licenses).
  hero: { image: 'assets/hero.jpg', alt: 'An older person\u2019s hands holding a young seedling in soil, with a child\u2019s hands reaching toward it', credit: '' },

  // The story of the need and the ask. Take it from Linda's approved letter. Empty hides the section.
  need: {
    heading: 'Why we\u2019re asking',
    // Linda's letter, with Giving Tuesday changed to the holiday season (approved by Linda Dec 10). Set enabled to false and the two paragraphs below show instead.
    letter: {
      enabled: true,
      visibleBlocks: 3,           // paragraphs shown before "Read the full letter"
      moreLabel: 'Read the full letter',
      button: 'Donate here for a more resilient Redlands',
      blocks: [
        { p: 'Dear Friends,' },
        { p: 'This holiday season, I\u2019d like to share why a gift to ANCA Redlands matters to you, your children, and future generations.' },
        { p: 'As severe weather and other climate-related challenges intensify, we can prepare by strengthening our community, starting in our own neighborhoods, where each of us can make a meaningful difference. That is the heart of ANCA Redlands\u2019 work.' },
        { p: 'Guided by a comprehensive plan for building community resilience, ANCA has spent the past four years helping residents understand the challenges ahead and take practical action. Thanks to our amazing volunteers, we have offered the following programs at no charge to the public:' },
        { list: [
          '31 monthly speaker events exploring climate-related challenges and practical solutions;',
          '10 quarterly Repair Caf\u00e9s, where skilled volunteers repair items at no charge while demonstrating the environmental value of reuse; and',
          'Four annual community-wide Days of Climate Action celebrating Earth Day by engaging residents in hands-on projects, learning new skills, and connecting with resources for a more resilient future.'
        ] },
        { p: 'Our neighborhood work to date has focused on disaster preparedness. Eighty-seven (87) neighborhoods have created detailed plans for working together during a major emergency. Soon, ANCA will launch a program to help residents grow and share more food locally. This is all part of building local resilience.' },
        { p: 'At the center of our neighborhood work is something even more essential for our future: stronger relationships among neighbors. Resilience is strengthened when neighbors work together to prepare for disasters, grow food, conserve water, protect biodiversity, and face future challenges together.' },
        { p: 'What we do today can help ensure a safer, healthier, more livable future for ourselves, our children, and the generations to come who will inherit the consequences of the choices we make today.' },
        { p: 'Please make a holiday gift to sustain and expand this important work: the gift of a more resilient future for the Redlands we love and for generations to come.' }
      ],
      signoff: ['With gratitude,', 'Linda Hamilton', 'Executive Director', 'ANCA Redlands']
    },
    // Dec 20 to 31: this section follows the 12 Days of Resilience. A link with utm_content=day-NN (from an email or post) shows that day.
    // Otherwise the day follows the Pacific date. Linda's letter moves behind a fold. After graceDays past the last day the page returns to normal.
    daily: {
      enabled: true,
      start: '2026-12-20',
      days: 12,
      graceDays: 7,
      imageBase: 'assets/12days/day-',
      foldLabel: 'Read Linda\u2019s full letter',
      entries: {
            "1": {
              "date": "Dec. 20",
              "title": "12 Days of Resilience",
              "sub": "Ten building blocks. One stronger community.",
              "body": [
                "As the year comes to a close, I’m thinking about what helps a community face an uncertain future. Climate change brings real challenges, from extreme heat and drought to powerful storms and emergencies. But resilience grows through the connections we build with one another.",
                "For the next twelve days, ANCA Redlands will share ten building blocks for a climate-resilient community, and a small action each of us can take. One neighbor checking on another may seem simple. Together, those connections help make Redlands safer, stronger, and more caring.",
                "I hope you’ll follow along, try an action, and help us carry this work into 2027. Your year-end gift will support ANCA’s work to build resilience neighborhood by neighborhood."
              ],
              "cta": "Give to ANCA Redlands",
              "alt": "12 Days of Resilience: the ten building blocks of a climate-resilient community, all lit.",
              "signoff": "With gratitude,",
              "letter": true
            },
            "2": {
              "date": "Dec. 21",
              "title": "Grow local. Share more.",
              "sub": "A resilient community keeps good food close to home.",
              "body": [
                "Gardens, local growers, and neighbors who share what they grow can make our food system more connected and less vulnerable to disruptions far away. Every local purchase and every shared harvest helps strengthen those ties."
              ],
              "cta": "Support neighborhood resilience",
              "alt": "Day 2: Grow local. Share more. The Local, Sustainable Food System block is highlighted.",
              "action": "Buy one item from a local grower or farmers market, or start planning a spring garden.",
              "block": "Local, Sustainable Food System"
            },
            "3": {
              "date": "Dec. 22",
              "title": "Every drop adds up.",
              "sub": "Water is precious, and every saved drop matters.",
              "body": [
                "Drought and a changing climate put pressure on the water we all depend on. Small household steps, repeated across a neighborhood, can add up to meaningful conservation."
              ],
              "cta": "Help ANCA build a more resilient Redlands",
              "alt": "Day 3: Every drop adds up. The Sustained Water Conservation block is highlighted.",
              "action": "Check a faucet or sprinkler for leaks, or try a two-minute shower.",
              "block": "Sustained Water Conservation"
            },
            "4": {
              "date": "Dec. 23",
              "title": "Make room for life.",
              "sub": "A resilient neighborhood makes room for nature.",
              "body": [
                "Native plants, birds, and pollinators help keep local ecosystems healthy through heat and drought. Even a small yard or balcony can offer food and shelter."
              ],
              "cta": "Support the work of building resilience together",
              "alt": "Day 4: Make room for life. The Protection of Biodiversity block is highlighted.",
              "action": "Choose one native plant for your yard or balcony.",
              "block": "Protection of Biodiversity"
            },
            "5": {
              "date": "Dec. 24",
              "title": "Prepared neighbors are stronger neighbors.",
              "sub": "In an emergency, knowing your neighbors can make a difference.",
              "body": [
                "A plan is more useful when people know who may need help, how to share information, and where to turn. Through Map Your Neighborhood, 87 Redlands neighborhoods have taken steps to prepare together."
              ],
              "cta": "Help ANCA strengthen neighborhood preparedness",
              "alt": "Day 5: Prepared neighbors are stronger neighbors. The Neighborhoods Prepared for Disaster block is highlighted.",
              "action": "Learn the names of the neighbors on either side of you. Ask yourself: How would we check on one another after a disaster?",
              "block": "Neighborhoods Prepared for Disaster"
            },
            "6": {
              "date": "Dec. 25",
              "title": "Keep community close.",
              "sub": "A local purchase can help your community thrive.",
              "body": [
                "When we support local shops and makers, more of our spending stays close to home, supporting the people and businesses that make Redlands special."
              ],
              "cta": "Invest in a more resilient community",
              "alt": "Day 6: Keep community close. The Localized Economy block is highlighted.",
              "action": "Choose a gift from a local shop or maker the next time you shop.",
              "block": "Localized Economy"
            },
            "7": {
              "date": "Dec. 26",
              "title": "Small steps. Less waste.",
              "sub": "Using less energy can ease bills and reduce carbon pollution.",
              "body": [
                "Small improvements in homes and businesses, from efficient lighting to better insulation, can add up across a community."
              ],
              "cta": "Help ANCA keep local climate action moving",
              "alt": "Day 7: Small steps. Less waste. The Energy Efficient Homes and Businesses block is highlighted.",
              "action": "Switch one bulb to LED, unplug an idle device, or remember to turn off lights when you leave a room.",
              "block": "Energy Efficient Homes & Businesses"
            },
            "8": {
              "date": "Dec. 27",
              "title": "A caring community checks in.",
              "sub": "Community resilience includes caring for one another’s health.",
              "body": [
                "Heat waves, wildfire smoke, and other disruptions can make it harder to get the care we need. A check-in can help a neighbor feel seen, and help us notice when someone may need support."
              ],
              "cta": "Support a community where care reaches everyone",
              "alt": "Day 8: A caring community checks in. The Localized Accessible Health Care block is highlighted.",
              "action": "Think of a neighbor who might have trouble getting care. If it feels right, check in.",
              "block": "Localized Accessible Health Care"
            },
            "9": {
              "date": "Dec. 28",
              "title": "Fix it. Use it again.",
              "sub": "Repairing and reusing keeps useful things in use.",
              "body": [
                "The best waste is what we never create. Repairing an item can save money, keep it out of the landfill, and connect us with people who know how to fix things."
              ],
              "cta": "Help ANCA grow practical, community-centered solutions",
              "alt": "Day 9: Fix it. Use it again. The Zero Waste Community block is highlighted.",
              "action": "Repair or reuse one item, or plan to bring something to ANCA’s Repair Café on Jan. 23.",
              "block": "Zero Waste Community"
            },
            "10": {
              "date": "Dec. 29",
              "title": "One trip can make a difference.",
              "sub": "How we get around can help shape a healthier neighborhood.",
              "body": [
                "Walking, biking, carpooling, and public transit can reduce emissions and bring more life to our streets. One trip at a time, we can make lower-carbon choices more familiar."
              ],
              "cta": "Support climate action that starts close to home",
              "alt": "Day 10: One trip can make a difference. The Low Carbon Transportation block is highlighted.",
              "action": "Walk or bike for one trip you’d usually drive.",
              "block": "Low Carbon Transportation"
            },
            "11": {
              "date": "Dec. 30",
              "title": "More shade. Safer streets.",
              "sub": "Shade can help a neighborhood face dangerous heat.",
              "body": [
                "Trees, cooler surfaces, and shaded streets can make hot days safer and more comfortable, and may help reduce energy bills."
              ],
              "cta": "Help build a cooler, more resilient Redlands",
              "alt": "Day 11: More shade. Safer streets. The Cooling Strategies for Homes and Neighborhoods block is highlighted.",
              "action": "Notice where your block lacks shade. Talk with a neighbor about what could help.",
              "block": "Cooling Strategies for Homes & Neighborhoods"
            },
            "12": {
              "date": "Dec. 31",
              "title": "Thank you for building resilience with us",
              "sub": "Carry this work into 2027.",
              "body": [
                "Thank you for following ANCA Redlands’ 12 Days of Resilience and for the many ways you care for this community. Resilience is built through practical steps, shared knowledge, and neighbors looking out for one another.",
                "As we prepare to welcome 2027, I hope you’ll help ANCA continue this work, from disaster preparedness and local food resilience to repair, conservation, and stronger neighborhood connections. Your year-end gift will help carry these efforts forward.",
                "If you’ve already given, thank you. If you haven’t yet, please consider making a gift today, and sharing this campaign with a neighbor. Together, we can give Redlands a stronger foundation for the year ahead."
              ],
              "cta": "Make your year-end gift",
              "alt": "Thank you for building resilience with us. Carry this work into 2027. The ten building blocks, all lit.",
              "signoff": "With appreciation,",
              "letter": true
            }
          },
    },
    paragraphs: [
      'In ANCA\u2019s first four years, we have already demonstrated what neighbors working together can accomplish. Now, in our fifth year, with your help, we\u2019re ready to build on that progress.',
      'Together we can build community resilience not just to survive what\u2019s ahead, but to create a healthier, safer, and more connected community.'
    ]
  },

  // Ways to give.
  //   form 'phase'   = follows the date rule above
  //   form 'contact' = opens an email to org.contactEmail (for leadership gifts and checks)
  //   hideIfSameAsMain = hide this card while it would repeat the main button's link
  waysIntro: 'Choose a one-time gift, steady monthly giving, or become an ANCA Guardian and provide major support.',
  ways: [
    { kicker: 'One time', title: 'Give today',
      text: 'A one-time gift of any amount is\nalways welcome.\nEvery contribution is appreciated.',
      form: 'phase', button: 'Give today' },
    { kicker: 'Monthly', title: 'Become a Climate Hero',
      text: 'Regular monthly support helps ANCA sustain existing programs and meet increasing challenges.',
      form: 'climateHero', button: 'Give monthly or one time' },
    { kicker: 'Leadership gift', title: 'ANCA Guardian',
      text: 'A gift of $1,000 or more at a critical time helps ANCA strengthen and expand our programs and increase our impact.',
      form: 'guardian', button: 'Become an ANCA Guardian' }
  ],

  // Optional goal display, updated by hand for now. Turn on when a goal is ready.
  goal: { enabled: false, name: '', raised: 0, target: 0, updated: '' },

  // The 12 Days. Each day opens on its date and shows its content. Future days show only the date.
  // Add content as entries keyed by day number: 1: { title: '', text: '', action: '' }
  twelveDays: {
    enabled: false,   // switched off. The day-by-day copy below is kept for next year or for social posts.
    start: '2026-12-20',
    days: 12,
    blockPrefix: 'Building Block',
    givingPromptDays: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],   // every day shows a Give button on its own date, so one list covers the whole run. Remove a number to drop that day's button.
    promptButton: 'Give today',
    intro: 'One idea a day on building a resilient community, from food and water to shade and neighbors.',
    entries: {
      1: { title: 'Why neighbors', text: 'Climate resilience is built one neighborhood at a time. Over the next twelve days we will walk through ten building blocks of a climate-resilient community.', action: 'Say hello to a neighbor you have not talked with in a while.' },
      2: { title: 'Local, Sustainable Food System', text: 'A local food system keeps healthy food close to home and less dependent on long supply chains. Gardens, sharing between neighbors, and local growers all strengthen it.', action: 'Buy one item today from a local grower or farmers market.' },
      3: { title: 'Sustained Water Conservation', text: 'Every drop saved at home is one less drawn from a stressed supply. Small changes in how we water and wash add up across a whole neighborhood.', action: 'Check one sprinkler or faucet for leaks.' },
      4: { title: 'Protection of Biodiversity', text: 'Native plants, birds, and pollinators keep our local ecosystems healthy and better able to handle heat and drought. Even a small yard or balcony can give them a home.', action: 'Choose one native plant for your yard or balcony.' },
      5: { title: 'Disaster Preparedness at Neighborhood Level', text: 'Neighbors who know each other recover faster after an emergency. Map Your Neighborhood helps blocks make a plan before they need one.', action: 'Learn the names of the neighbors on either side of you.' },
      6: { title: 'Localized Economy', text: 'When we spend locally, more of that money circulates in our community and supports the neighbors who make Redlands what it is.', action: 'Give a gift from a local shop or maker.' },
      7: { title: 'Energy Efficient Homes & Businesses', text: 'Efficient buildings cost less to run and put less carbon in the air. Simple steps, from lighting to insulation, help households and small businesses alike.', action: 'Switch one bulb to LED or unplug one idle device.' },
      8: { title: 'Localized Accessible Health Care', text: 'A resilient community has health care people can reach close to home, especially during heat waves, smoke, and other disruptions.', action: 'Check in on a neighbor who may have trouble getting care.' },
      9: { title: 'Zero Waste Community', text: 'The best waste is the waste we never make. Repair Café shows how mending what we own saves money and keeps things out of the landfill.', action: 'Repair or reuse one item instead of throwing it away.' },
      10: { title: 'Low Carbon Transportation System', text: 'Walking, biking, carpooling, and transit cut emissions and make our streets safer and more connected.', action: 'Walk or bike one trip you would normally drive.' },
      11: { title: 'Cooler Homes & Neighborhoods', text: 'Shade trees, lighter surfaces, and cooler streets protect neighbors from dangerous heat and lower energy bills.', action: 'Notice where your block lacks shade and talk it over with a neighbor.' },
      12: { title: 'Thank you', text: 'Thank you for building a more resilient Redlands with us. Your support carries this work into the new year.', action: 'Share this page with one neighbor.' }
    }
  },

  // Only used if a matcher is found. Turn on and fill in.
  match: { enabled: false, matched: '', cap: '', window: '', howCounted: '', announcement: '' },

  // What ANCA does, in words. Drawn from the Programs page on the Hub. Linda to confirm they are current.
  // Each item: title, text, url (optional "Learn more" link), confirm (a note shown only in draft).
  programs: {
    enabled: true,
    heading: 'What ANCA does',
    intro: 'ANCA turns climate concern into community strength by providing education on sustainable-living practices, organizing neighborhoods to be prepared for more severe climate impacts, and mobilizing local networks to plan for working in a more challenging environment. At a time when things can feel overwhelming, ANCA helps residents rediscover their capacity to care for one another and act together.',
    moreLink: { label: 'Learn more \u2192', url: 'https://redlands-anca.hub.arcgis.com/pages/programs' },
    items: [
      { title: 'Speakers\u2019 Series',
        text: 'A monthly educational series on Resilient Living that helps our community members think more proactively about how we need to live in a future shaped by climate disruptions.',
        url: '' },
      { title: 'Map Your Neighborhood',
        text: 'Our disaster preparedness program brings neighborhoods together to create plans for how to respond to major disasters and learn other ways to become more resilient in these uncertain times.',
        url: 'https://redlands-anca.hub.arcgis.com/pages/map-your-neighborhood~3163fbe8118c4d04b23f395bf96cc88c' },
      { title: 'Repair Caf\u00e9',
        text: 'A popular quarterly event where skilled volunteers repair everyday items at no charge, reducing waste, saving money, and sharing skills that support sustainable living.',
        url: 'https://redlands-anca.hub.arcgis.com/pages/ecohub~0d973637c2b344b99620af238f04b6d9' },
      { title: 'Day of Climate Action',
        text: 'A city-wide day of action, learning, and celebration that inspires and motivates year-round sustainable living practices.',
        url: 'https://www.redlandsearthday.org/home' },
      { title: 'At-Risk Neighborhood Initiative',
        text: 'A coalition of residents and organizations that provides neighborhoods most at-risk from climate impacts with useful information, local resources, and opportunities to participate in preparing for a more challenging future.',
        url: '' }
    ]
  },

  // Names only, no amounts. Only list people who agreed to be named. Empty hides the section.
  supporters: { heading: 'Our supporters', intro: '', names: [], note: '' },

  // Other ways to help. Empty url hides the button on the live page. 'share' copies or shares this page's link.
  help: [
    { label: 'Volunteer',       url: 'https://redlands-anca.hub.arcgis.com/pages/get-involved' },
    { label: 'Share this page', url: 'share' }
  ],

  footer: {
    taxLine: 'ANCA Redlands is a 501(c)(3) nonprofit.',
    note: ''
  },

  // Zeffy tip note. The short hint shows under the Give buttons and links to the full note in the footer.
  tip: {
    hint: 'Zeffy asks for an optional tip.',
    link: 'See how to skip it.',
    title: 'A note about Zeffy\u2019s optional tip.',
    note: 'Gifts are processed by Zeffy, which asks donors for an optional tip. To skip it, choose Other. A Contribution field will appear. Enter 0 in that box. No extra amount will be charged.'
  },

  // Optional visit counting without cookies. Paste a GoatCounter site code to turn on.
  analytics: { goatcounter: '' }
};
