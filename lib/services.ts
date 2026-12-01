import type { IconName } from "@/components/Icon";
import type { PLANS } from "@/lib/site";

/** A plan name exactly as it appears in PLANS, so prices are always read from lib/site.ts. */
export type PlanName = (typeof PLANS)[number]["name"];

export interface ServiceFAQ {
  q: string;
  a: string;
}

export interface Service {
  slug: string;
  icon: IconName;
  /** Short label for nav, footer, related links. */
  shortName: string;
  /** Card title used on homepage + services hub. */
  cardTitle: string;
  cardText: string;
  cardFeatures: string[];
  /** SEO */
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  keywordCluster: string[];
  /** Page content */
  eyebrow: string;
  h1: string;
  heroSub: string;
  whatItIs: { heading: string; body: string[] };
  howWeDoIt: { heading: string; intro: string; steps: { title: string; text: string }[] };
  whoItsFor: { heading: string; intro: string; bullets: string[] };
  faqs: ServiceFAQ[];
  /** slugs of related services */
  related: string[];
  /** The "hat" we wear for the owner (the homepage hats cards). */
  hat: string;
  /** Simple "what you get", shown as checked cards on the page. */
  includes: string[];
  /** Cheapest plan that includes this service. */
  startsAt: { plan: string; price: string; note?: string };
  /** Which plan fits whom. Prices are looked up from PLANS, never typed here. */
  planFit?: { heading: string; intro: string; rows: { plan: PlanName; fit: string }[] };
  /** Guides and pages that go deeper on this service. */
  reading?: { href: string; label: string }[];
}

export const services: Service[] = [
  {
    slug: "local-seo",
    icon: "search",
    shortName: "Local SEO",
    cardTitle: "Local SEO",
    cardText:
      "Rank higher in Google searches for your city and service area. We handle on-page optimization, content, and link building so you get found and stay found.",
    cardFeatures: [
      "On-page SEO & keyword targeting",
      "Local content creation",
      "Citation building & link outreach",
    ],
    metaTitle: "RGV SEO & Local SEO Services",
    metaDescription:
      "RGV SEO and local SEO for small businesses in Harlingen, McAllen, Brownsville and across the Valley. Rank in Google Maps, get monthly reports, no contract.",
    primaryKeyword: "local SEO services",
    keywordCluster: [
      "local SEO services",
      "local SEO company",
      "local search optimization",
      "local SEO Harlingen",
      "Rio Grande Valley SEO",
    ],
    eyebrow: "Local SEO",
    h1: "RGV Local SEO That Gets You Found First",
    heroSub:
      "When someone nearby searches for what you offer, you want to be the first name they see. Our local SEO services put your business at the top of local search and keep it there.",
    whatItIs: {
      heading: "What is local SEO?",
      body: [
        "Local SEO is the practice of optimizing your website and online presence so your business ranks in local search results: the map pack, the \"near me\" searches, and the city-and-service queries your customers actually type. It's how a service business shows up before the competition when it matters most.",
        "As a local SEO company, we focus on the signals Google uses to rank local businesses: relevant on-page content, consistent business information across the web, genuine reviews, and authoritative links. Done right, local search optimization compounds, and the traffic keeps growing long after the work is done.",
        "In the Rio Grande Valley, local SEO also means covering more than one city. Someone searching in McAllen and someone searching in Harlingen see different map results for the same service, and plenty of them search in Spanish. We build a page for each service and each city you actually serve, in English and Spanish where it fits, so Google can match you to the right search in the right place.",
        "Local SEO is also how AI answers find you. When someone asks ChatGPT, Google's AI Overviews or Perplexity for a business like yours nearby, those tools lean on the same signals: clear service pages, consistent business details and reviews. The work that helps you rank on Google helps you get named in AI answers too.",
      ],
    },
    howWeDoIt: {
      heading: "How we do local SEO",
      intro:
        "No black-box promises. Every local SEO engagement follows the same disciplined process, and you see exactly what's moving each month.",
      steps: [
        {
          title: "Keyword & competitor research",
          text: "We map the searches your customers use and study who currently ranks for them, so we target terms you can realistically win and that actually drive booked work.",
        },
        {
          title: "On-page optimization",
          text: "Titles, headings, service pages, internal links, and schema markup get tuned around your priority keywords so Google understands exactly what you do and where you do it.",
        },
        {
          title: "Local content creation",
          text: "We publish location and service content that answers real customer questions, builds topical authority, and gives Google fresh reasons to rank you.",
        },
        {
          title: "Citations & link outreach",
          text: "We lock down NAP consistency across directories and earn links from relevant local sources to build the authority that moves rankings.",
        },
      ],
    },
    whoItsFor: {
      heading: "Who local SEO is for",
      intro:
        "Local SEO is the highest-leverage channel for any business that serves customers in a defined area. It's a fit if you:",
      bullets: [
        "Rely on customers finding you on Google before they ever call",
        "Serve a specific city, region, or set of neighborhoods",
        "Lose business to competitors who simply rank higher than you",
        "Want a marketing channel that compounds instead of stopping the day you stop paying for ads",
      ],
    },
    faqs: [
      {
        q: "How long does local SEO take to work?",
        a: "Local SEO typically takes 60 to 90 days to show meaningful traction and continues compounding from there. Google Business Profile and citation work can move within 30 days, while ranking for competitive keywords builds over several months. We give you honest timelines per keyword from day one and report progress every month.",
      },
      {
        q: "What's the difference between local SEO and regular SEO?",
        a: "Local SEO focuses on ranking for searches tied to a place, like \"plumber in Harlingen\" or \"med spa near me\", and on the Google map pack. Regular SEO targets broader, non-geographic terms. For a business that serves customers in a defined area, local search optimization is where nearly all the high-intent traffic lives.",
      },
      {
        q: "Do you guarantee first-page rankings?",
        a: "No reputable local SEO company can guarantee a specific ranking, because Google's algorithm isn't ours to control. What we guarantee is a disciplined process, honest reporting, and steady, measurable progress on the keywords that drive booked work for your business.",
      },
      {
        q: "Do I need a website from you to get local SEO?",
        a: "Yes. Local SEO & Google Profile is an add-on to Plant the Flag, the website we build, host and maintain for you. That gives us control of the titles, pages, speed and schema that local rankings depend on. Adding Local SEO also waives the one-time $399 build fee on the website.",
      },
      {
        q: "What will I see in the monthly report?",
        a: "A plain-English summary of what we worked on that month, how your priority searches and your Google profile are trending, and what we're doing next. No jargon, and you can ask us about any line in it.",
      },
      {
        q: "Can you do local SEO in both English and Spanish?",
        a: "Yes. Bilingual content is available on every plan, which is a real advantage in the Rio Grande Valley and other bilingual markets. Ranking for Spanish-language searches often means far less competition and a customer base your competitors are ignoring.",
      },
      {
        q: "Can I cancel local SEO if it isn't working for me?",
        a: "Yes. Every plan and add-on is month-to-month, so you can drop Local SEO & Google Profile at any time. We would rather earn your business every month with honest reporting than lock you into a contract.",
      },
    ],
    related: ["google-business-profile", "paid-advertising", "social-media-newsletter"],
    hat: "SEO Specialist",
    includes: [
      "A keyword plan vs. the competitors you're losing to",
      "City & service pages that match real searches",
      "On-page and technical cleanup",
      "Monthly content and local link building",
      "Monthly report: what moved, what's next",
    ],
    startsAt: { plan: "the Local SEO & Google Profile add-on", price: "$297/mo", note: "on top of your $397/mo website" },
    planFit: {
      heading: "Which plan fits",
      intro: "Local SEO is an add-on to your website. Here is how it fits with the rest.",
      rows: [
        { plan: "Local SEO & Google Profile add-on", fit: "The usual pick. Added to your website, it covers your Google Business Profile, city and service pages, on-page cleanup, monthly content and a monthly report." },
        { plan: "Content Crew add-on", fit: "Add it if you also want fresh reels and posts every week for your Google profile and social feeds." },
        { plan: "Ads Management add-on", fit: "Add it for calls now while SEO builds. Ad spend is billed by Google or Meta directly." },
      ],
    },
    reading: [
      { href: "/blog/how-much-does-seo-cost-rio-grande-valley", label: "How much does SEO cost in the RGV?" },
      { href: "/blog/local-seo-vs-regular-seo", label: "Local SEO vs. regular SEO" },
      { href: "/blog/how-to-rank-higher-google-maps-rio-grande-valley", label: "How to rank higher on Google Maps" },
      { href: "/blog/local-seo-brownsville-tx-checklist", label: "Brownsville local SEO checklist" },
    ],
  },
  {
    slug: "google-business-profile",
    icon: "map-pin",
    shortName: "Google Business Profile",
    cardTitle: "Google Business Profile & Local Visibility",
    cardText:
      "Get found when customers nearby search for what you offer. We optimize your Google presence and lock down NAP consistency across all directories.",
    cardFeatures: [
      "GBP setup & full optimization",
      "NAP audit & citation consistency",
      "Review generation automation",
    ],
    metaTitle: "Google Business Profile Optimization & Local Visibility",
    metaDescription:
      "Google Business Profile setup, optimization, and review generation. Lock down NAP consistency and win the map pack with RGV Performance Marketing.",
    primaryKeyword: "Google Business Profile optimization",
    keywordCluster: [
      "Google Business Profile optimization",
      "Google Business Profile management",
      "local map pack ranking",
      "GBP optimization service",
      "NAP consistency",
    ],
    eyebrow: "Google Business Profile",
    h1: "Own the Map Pack in Your City",
    heroSub:
      "Your Google Business Profile is the first thing customers see when they search nearby. We optimize it end to end so you show up in the map pack, earn more reviews, and turn searches into calls.",
    whatItIs: {
      heading: "What is Google Business Profile optimization?",
      body: [
        "Your Google Business Profile is the listing that appears in Google Maps and the local \"map pack\", the three businesses Google features above the regular results. For local service businesses, this single listing often drives more calls and direction requests than the website itself.",
        "Google Business Profile optimization means filling out every field correctly, choosing the right categories, posting regularly, generating a steady flow of reviews, and keeping your name, address, and phone number perfectly consistent everywhere they appear online. These are the signals that decide who wins the map pack.",
        "For a service-area business in the Valley, the profile also tells Google which cities you cover. If you drive to customers instead of having them come to you, you can hide your street address and list the cities you serve, such as Harlingen, McAllen and Brownsville. Getting that setting right matters, because a wrong pin or service area can show your listing in the wrong place.",
      ],
    },
    howWeDoIt: {
      heading: "How we optimize your profile",
      intro:
        "We treat your profile as a living asset, not a set-it-and-forget-it listing. Here's the process:",
      steps: [
        {
          title: "Full profile setup & optimization",
          text: "We complete and optimize every section (categories, services, attributes, hours, photos, and description) so Google has every reason to rank you and customers have every reason to choose you.",
        },
        {
          title: "NAP audit & citation cleanup",
          text: "We audit your name, address, and phone number across the web and fix inconsistencies that quietly suppress your ranking and confuse customers.",
        },
        {
          title: "Review generation automation",
          text: "We set up automated review requests so happy customers leave reviews consistently. Reviews are one of the strongest levers for both ranking and trust.",
        },
        {
          title: "Ongoing posts & monitoring",
          text: "We keep the profile active with posts and updates and watch for ranking changes, suspensions, and competitor moves so nothing slips.",
        },
      ],
    },
    whoItsFor: {
      heading: "Who this is for",
      intro: "Google Business Profile optimization is essential if you:",
      bullets: [
        "Serve customers in a specific local area",
        "Get most of your business from phone calls or walk-ins",
        "Are being outranked in the map pack by competitors with more reviews",
        "Have inconsistent business info scattered across old directory listings",
      ],
    },
    faqs: [
      {
        q: "What is the Google map pack?",
        a: "The map pack is the block of three local businesses Google shows above the regular search results, alongside a map. Ranking here puts you in front of customers at the exact moment they're searching nearby, and it often drives more calls and visits than any other channel for a local business.",
      },
      {
        q: "How do I get more Google reviews?",
        a: "The reliable way is to ask every happy customer right after the job, through an automated text or email that links straight to your review form. We set this up so requests go out consistently without you having to remember. Steady, genuine reviews are the strongest signal for both map-pack ranking and customer trust.",
      },
      {
        q: "Why does NAP consistency matter?",
        a: "NAP stands for Name, Address, and Phone number. When these differ across directories, like an old suite number or a former phone line, Google loses confidence in which information is correct, and your ranking suffers. We audit and standardize your NAP everywhere it appears so the signals all point the same direction.",
      },
      {
        q: "Can you fix a suspended or duplicate listing?",
        a: "In most cases, yes. We handle reinstatement requests for suspended profiles and merge or remove duplicate listings that split your reviews and dilute your ranking. We'll assess your situation honestly and tell you what's realistic before we start.",
      },
      {
        q: "Is Google Business Profile optimization a one-time job?",
        a: "Initial optimization is a one-time setup, but profiles perform best with ongoing attention: fresh posts, new photos, a steady review flow, and monitoring for changes. That's why it's part of the monthly Local SEO & Google Profile add-on rather than sold as a single project.",
      },
      {
        q: "Can I show up in the map pack in a city where I don't have an office?",
        a: "It's harder, and anyone who promises it is guessing. Google weighs distance, relevance and prominence, so map results favor businesses close to the searcher. Setting your service area correctly, earning reviews that mention the cities you serve, and having a page on your website for each city all help. Those city pages also help you show up in the regular results below the map.",
      },
      {
        q: "How soon will profile changes show results?",
        a: "Google Business Profile fixes often show results within 30 days, faster than most SEO work. Reviews and regular posts keep building on that over the following months, and we report what moved every month.",
      },
    ],
    related: ["local-seo", "lead-management", "paid-advertising"],
    hat: "Google Profile Manager",
    includes: [
      "Full profile setup & optimization",
      "Business info fixed everywhere online",
      "Automatic review requests",
      "Regular posts and fresh photos",
      "Ongoing monitoring",
    ],
    startsAt: { plan: "the Local SEO & Google Profile add-on", price: "$297/mo", note: "on top of your $397/mo website" },
    planFit: {
      heading: "Which plan fits",
      intro: "Your Google profile is managed as part of the Local SEO & Google Profile add-on, on top of your website.",
      rows: [
        { plan: "Local SEO & Google Profile add-on", fit: "Profile setup and management, review requests, posts and photos, plus the city and service pages that back the profile up. Added to your website." },
        { plan: "Plant the Flag (website)", fit: "The base the profile links to: a fast website and a lead inbox that texts every new lead back." },
        { plan: "Content Crew add-on", fit: "Add it for fresh photos and posts from the reels we edit each week." },
      ],
    },
    reading: [
      { href: "/blog/google-business-profile-checklist-rio-grande-valley", label: "Google Business Profile checklist for RGV businesses" },
      { href: "/blog/how-to-rank-higher-google-maps-rio-grande-valley", label: "How to rank higher on Google Maps" },
      { href: "/services/local-seo", label: "Local SEO services" },
    ],
  },
  {
    slug: "paid-advertising",
    icon: "megaphone",
    shortName: "Paid Advertising",
    cardTitle: "Paid Advertising",
    cardText:
      "Google and Meta campaigns built for ROI, not just impressions. We track every lead and optimize constantly.",
    cardFeatures: [
      "Google Search & Display Ads",
      "Facebook & Instagram Ads",
      "Retargeting campaigns",
    ],
    metaTitle: "Paid Advertising: Google & Meta Ads Management",
    metaDescription:
      "ROI-focused Google and Facebook ads management for local businesses. We build, track, and optimize campaigns around leads, not vanity metrics.",
    primaryKeyword: "paid advertising management",
    keywordCluster: [
      "paid advertising management",
      "Google Ads management",
      "Facebook ads management",
      "PPC management",
      "local business advertising",
    ],
    eyebrow: "Paid Advertising",
    h1: "Ads Built for Leads, Not Impressions",
    heroSub:
      "We build Google and Meta campaigns engineered around one thing: leads you can book. Every dollar is tracked, every campaign is optimized, and you always know what your spend is producing.",
    whatItIs: {
      heading: "What is paid advertising management?",
      body: [
        "Paid advertising management is the build, tracking, and ongoing optimization of your ad campaigns on platforms like Google Search, Google Display, Facebook, and Instagram. It's how you put your business in front of high-intent customers right away, without waiting for SEO to compound.",
        "The difference between ads that drain a budget and ads that print leads is management. We set up conversion tracking from day one, write and test creative, tune targeting, and cut what isn't working, so your spend concentrates on the campaigns that actually book appointments.",
        "Ads only pay off when the page and the follow-up are ready. A click that lands on a slow page, or a lead that waits hours for a reply, is money spent for nothing. That's why ads run on top of your website plan: the landing page, the call and form tracking, and the lead inbox that replies to every new lead in seconds are already in place before the first dollar is spent.",
      ],
    },
    howWeDoIt: {
      heading: "How we run your ads",
      intro:
        "We manage ad spend like it's our own money. Here's how every campaign comes together:",
      steps: [
        {
          title: "Tracking & strategy first",
          text: "Before a single dollar is spent, we set up conversion tracking so every lead is attributed. Then we build a strategy around the offers and audiences most likely to convert.",
        },
        {
          title: "Campaign build & creative",
          text: "We build Google Search, Display, Facebook, and Instagram campaigns with copy and creative written to convert, not just to look good.",
        },
        {
          title: "Retargeting",
          text: "We re-engage people who visited but didn't convert, keeping your business in front of warm prospects until they're ready to book.",
        },
        {
          title: "Constant optimization",
          text: "We watch the numbers continuously, shift budget to winners, pause losers, and report on leads, calls, and cost per result, never just impressions.",
        },
      ],
    },
    whoItsFor: {
      heading: "Who paid advertising is for",
      intro: "Paid advertising is the right move if you:",
      bullets: [
        "Need leads now and can't wait months for SEO to compound",
        "Have a clear offer and the capacity to take on more work",
        "Want to stop guessing whether your ad spend is producing results",
        "Are ready to fund an ad budget and let us manage every dollar of it",
      ],
    },
    faqs: [
      {
        q: "Does my ad spend come out of the monthly fee?",
        a: "No. The Ads Management add-on covers building and running your campaigns. The ad spend itself, what you pay Google or Meta to show the ads, is a separate budget the platform bills to you directly. We help you set the right budget and manage every dollar of it; you fund the account.",
      },
      {
        q: "How quickly will paid ads generate leads?",
        a: "Paid ads can start generating leads within the first week, which makes them the fastest channel we offer. The first few weeks are partly a learning period as we gather conversion data and optimize, after which performance and cost per lead typically improve steadily.",
      },
      {
        q: "Should I run Google Ads or Facebook Ads?",
        a: "It depends on your business. Google Ads capture people actively searching for what you offer, which usually means higher intent. Facebook and Instagram ads are powerful for awareness, retargeting, and visual offers. We recommend the right mix based on your goals. The Ads Management add-on runs Google or Meta.",
      },
      {
        q: "How do you measure whether the ads are working?",
        a: "We track conversions (leads, calls, and form fills), not vanity metrics like impressions or clicks alone. You get reporting that shows how many leads each campaign produced and what they cost, so you always know the return on your spend.",
      },
      {
        q: "What's a realistic ad budget to start with?",
        a: "It varies by industry and how competitive your local market is. We'll recommend a starting budget based on your goals and the cost of leads in your area, then scale up the campaigns that prove they convert. The aim is always profitable growth, not spending for the sake of it.",
      },
      {
        q: "Can you run ads in Spanish?",
        a: "Yes. Bilingual content is available on every plan, and in the Rio Grande Valley a Spanish ad and landing page can reach customers your competitors' English-only ads miss. We'll tell you where Spanish is worth testing for your business.",
      },
      {
        q: "Can I start with ads and add SEO later?",
        a: "Yes. Everything is month-to-month, so many businesses start with ads for leads now and add Local SEO & Google Profile later, so over time more of their leads come from free search results instead of paid clicks.",
      },
    ],
    related: ["local-seo", "lead-management", "social-media-newsletter"],
    hat: "Ads Manager",
    includes: [
      "Google Search ads",
      "Meta (Facebook & Instagram) ads",
      "Call & form tracking from day one",
      "Retargeting people who visited",
      "Reports on leads and cost per lead",
    ],
    startsAt: { plan: "the Ads Management add-on", price: "$497/mo", note: "on top of your $397/mo website; ad spend is billed by Google and Meta directly" },
    planFit: {
      heading: "Which plan fits",
      intro: "Ads are an add-on to your website. Ad spend is always billed by Google or Meta directly.",
      rows: [
        { plan: "Plant the Flag (website)", fit: "The base every ads client needs: a fast landing page, call and form tracking, and a lead inbox that texts every new lead back." },
        { plan: "Ads Management add-on", fit: "Google or Meta ads built and managed for you on top of your website, with reports on leads and cost per lead." },
        { plan: "Local SEO & Google Profile add-on", fit: "Pair it with ads so you keep showing up on Google and Maps after the ad budget stops." },
      ],
    },
    reading: [
      { href: "/blog/how-much-do-google-ads-cost-rio-grande-valley", label: "How much do Google Ads cost in the RGV?" },
      { href: "/services/lead-management", label: "Lead management and follow-up" },
      { href: "/services/local-seo", label: "Local SEO services" },
    ],
  },
  {
    slug: "lead-management",
    icon: "settings",
    shortName: "Lead Management",
    cardTitle: "Lead Management, SMS & Email",
    cardText:
      "Every call, form, text and email in one inbox. Instant replies, two-way texting, follow-ups and promos that bring clients back.",
    cardFeatures: [
      "One inbox for calls, forms, texts & email",
      "Two-way SMS + automated follow-up",
      "Broadcast promos & booking reminders",
    ],
    metaTitle: "Lead Management, SMS & Email Marketing",
    metaDescription:
      "Never lose a lead again. One inbox for calls, forms, texts and email, two-way SMS, instant follow-up, broadcast campaigns and booking reminders.",
    primaryKeyword: "lead management",
    keywordCluster: [
      "lead management",
      "marketing automation",
      "lead nurturing automation",
      "lead pipeline software",
      "appointment scheduling automation",
      "missed call text back",
      "SMS and email marketing",
      "two-way SMS marketing",
      "business text message marketing",
      "email marketing for local business",
    ],
    eyebrow: "Lead Management",
    h1: "Never Lose Another Lead",
    heroSub:
      "Most local businesses lose leads simply because nobody followed up fast enough. We put every call, form, text and email in one inbox, reply in seconds, and keep clients coming back with texts and emails that sound like you.",
    whatItIs: {
      heading: "What is lead management with SMS & email?",
      body: [
        "Lead management is the system that captures every inquiry your marketing generates and moves it toward a booked appointment, automatically. Instead of leads landing in scattered inboxes, voicemails, and sticky notes, every prospect enters one organized pipeline where nothing falls through the cracks.",
        "Paired with marketing automation, it means new leads get an instant response, follow-ups happen on schedule without anyone remembering to send them, and appointments get booked while interest is still hot. Speed-to-lead is one of the biggest predictors of whether an inquiry turns into a customer, and automation is how you win it every time.",
        "It also covers two-way texting and email. When someone texts your business number or replies to an email, it lands in the same inbox and anyone on your team can answer. On top of that, broadcast campaigns send promos, announcements and seasonal offers to your whole list, the most direct way to bring past clients back.",
        "Missed calls are covered too. If you can't pick up, the caller gets a text back automatically, so the conversation keeps going instead of the lead calling the next business on the list. For a busy owner on a job site, that one feature keeps leads from slipping away.",
      ],
    },
    howWeDoIt: {
      heading: "How we build your pipeline",
      intro:
        "We connect your lead sources into one system and automate the busywork that usually kills conversion:",
      steps: [
        {
          title: "Every lead in one inbox",
          text: "Calls, forms, ads, texts and emails all land in one place, with a pipeline that shows where every prospect stands. Anyone on your team can pick up a conversation.",
        },
        {
          title: "Instant reply by text & email",
          text: "The moment a lead comes in, a text and email go out, answering fast while your business is still top of mind and before a slower competitor gets there. If you miss a call, missed call text back sends the caller a text right away, so they hear from you instead of dialing the next business.",
        },
        {
          title: "Follow-ups & broadcast campaigns",
          text: "Prospects who don't book right away get a follow-up sequence, and your whole list gets promos, announcements and seasonal offers on a schedule that never becomes noise.",
        },
        {
          title: "Booking & reminders",
          text: "Qualified leads book themselves into your calendar, and automatic reminders cut no-shows and keep the schedule full.",
        },
      ],
    },
    whoItsFor: {
      heading: "Who lead management is for",
      intro: "Lead management is essential if you:",
      bullets: [
        "Generate inquiries but lose some because follow-up is slow or inconsistent",
        "Juggle leads across texts, emails, voicemails, and forms",
        "Spend money on ads or SEO and want to convert more of what comes in",
        "Deal with no-shows or a calendar that's harder to fill than it should be",
        "Have a list of past clients you're not staying in touch with",
      ],
    },
    faqs: [
      {
        q: "Why does speed-to-lead matter so much?",
        a: "Because the business that responds first usually wins the customer. Inquiries go cold fast, and prospects often contact several businesses at once. Automated instant response means you reach every lead within seconds, while their interest is highest and before a competitor gets there, without anyone on your team having to drop what they're doing.",
      },
      {
        q: "What does the lead pipeline dashboard show me?",
        a: "It gives you one view of every lead and exactly where each one stands: new, contacted, booked, or won. Instead of inquiries scattered across inboxes and voicemails, you see the full picture at a glance, so nothing gets forgotten and you know precisely what your marketing is producing.",
      },
      {
        q: "Can it book appointments automatically?",
        a: "Yes. We set up appointment scheduling automation so qualified leads can book themselves into your calendar, with automatic reminders that reduce no-shows. It keeps your schedule full without the back-and-forth of manually coordinating every booking.",
      },
      {
        q: "What is missed call text back?",
        a: "When a call goes unanswered, the caller automatically gets a text from your business number so the conversation keeps going. They can reply right there, and the thread lands in the same inbox as your other leads. Missed call text back is included with every Plant the Flag website.",
      },
      {
        q: "Will this replace my team?",
        a: "No. It makes your team far more effective. Automation handles the repetitive, time-sensitive work: instant replies, scheduled follow-ups, reminders. Your people focus on the conversations that actually need a human, instead of losing leads to tasks that should have happened automatically.",
      },
      {
        q: "What does \"two-way SMS\" actually mean?",
        a: "It means you can have real back-and-forth text conversations with leads and customers from your business number, all in one inbox. When someone texts you, you see it and reply, just like a normal conversation, but organized so nothing gets lost and anyone on your team can pick it up.",
      },
      {
        q: "Can I send promotions to my whole customer list?",
        a: "Yes. Broadcast campaigns let you send promos, announcements, and follow-ups to your entire list at once over text and email. This is included with every website plan. We help you write the messages and schedule them so you stay top of mind without overwhelming your customers.",
      },
      {
        q: "Is text message marketing allowed under the rules?",
        a: "Yes, when done correctly. We set up your messaging to follow consent and opt-out requirements, so you're texting customers who've agreed to hear from you and can easily opt out. Doing it the right way also keeps your messages from being flagged as spam, which protects your deliverability.",
      },
      {
        q: "What's the difference between this and the newsletter?",
        a: "The newsletter is a planned monthly piece of content sent to your email list. Lead management with two-way SMS and email is the broader communication system: real-time conversations, broadcast blasts, and automated follow-up. Many clients use both: the newsletter for steady value, broadcasts and automations for timely offers and fast lead response.",
      },
      {
        q: "What happens when I miss a call?",
        a: "The caller gets an automatic text back from your business number, so they know you saw the call and can reply by text. The conversation lands in the same inbox as everything else, and anyone on your team can pick it up.",
      },
      {
        q: "Do I have to buy lead management separately?",
        a: "No. The lead inbox and automatic text and email follow-up come with every website plan, starting with Plant the Flag. Every add-on builds on top of it.",
      },
    ],
    related: ["paid-advertising", "social-media-newsletter", "google-business-profile"],
    hat: "Retention Specialist",
    includes: [
      "One inbox for calls, forms, texts & email",
      "Instant reply to every new lead",
      "Missed call text back",
      "Two-way texting from your business number",
      "Follow-ups, promos & rebooking texts",
      "Online booking with reminders",
    ],
    startsAt: { plan: "Plant the Flag", price: "$397/mo", note: "lead inbox and automatic text & email follow-up included" },
    planFit: {
      heading: "Which plan fits",
      intro: "Lead management comes with every website plan. The add-ons bring in more leads for it to catch.",
      rows: [
        { plan: "Plant the Flag (website)", fit: "Everything on this page: one inbox, instant replies, missed-call text back, two-way texting, campaigns and booking reminders, on a website we build and host." },
        { plan: "Ads Management add-on", fit: "A natural pair. Every lead from your Google or Meta ads lands in the same inbox and gets an instant reply." },
        { plan: "Local SEO & Google Profile add-on", fit: "More people finding you on Google and Maps, with every new lead landing in the same inbox." },
      ],
    },
    reading: [
      { href: "/services/ai-implementation", label: "AI implementation for small business" },
      { href: "/blog/ai-friday-ai-receptionist-answer-sheet", label: "AI receptionist answer sheet" },
      { href: "/services/paid-advertising", label: "Paid advertising management" },
    ],
  },
  {
    slug: "social-media-newsletter",
    icon: "calendar",
    shortName: "Social Media & Newsletter",
    cardTitle: "Social Media & Newsletter",
    cardText:
      "Stay top of mind with consistent social content and a monthly newsletter your customers actually want to read. You pick the topics, we handle the rest.",
    cardFeatures: [
      "Social media planner & scheduler",
      "Monthly newsletter (you pick the topic)",
      "Bilingual content available",
    ],
    metaTitle: "Social Media Management & Newsletter Marketing",
    metaDescription:
      "Consistent social content and a monthly newsletter your customers actually read. Social planner, scheduling, and bilingual content from RGV Performance Marketing.",
    primaryKeyword: "social media management",
    keywordCluster: [
      "social media management",
      "newsletter marketing service",
      "social media scheduling",
      "monthly newsletter service",
      "bilingual social media content",
    ],
    eyebrow: "Social Media & Newsletter",
    h1: "Stay Top of Mind, Every Single Month",
    heroSub:
      "Consistency is what keeps customers thinking of you first. We give you a social planner to schedule posts and a done-for-you monthly newsletter — you pick the topics, we handle the rest.",
    whatItIs: {
      heading: "What is social media & newsletter marketing?",
      body: [
        "Social media and newsletter marketing is how you stay visible to the customers you already have between purchases. Most businesses don't lose customers because they did bad work — they lose them because they faded from memory. Consistent content keeps your business in front of your audience so you're the first name they think of when they need you again.",
        "Our service combines a social media planner — a tool to plan and schedule posts across your platforms from one place — with a done-for-you monthly newsletter. You choose the topic each month; we write, design, and send it. With the Full Service Social add-on, we manage and post your social content for you, too.",
      ],
    },
    howWeDoIt: {
      heading: "How it works",
      intro: "We make staying consistent effortless, with as much or as little hands-on help as your plan includes:",
      steps: [
        {
          title: "Social media planner",
          text: "Every plan includes a scheduling tool to plan and queue posts across your platforms from one place — so your feed stays active without daily effort.",
        },
        {
          title: "Done-for-you monthly newsletter",
          text: "You pick the topic — a promotion, seasonal update, or service spotlight — and we write, design, and send it to your customer list. You stay top of mind without lifting a finger.",
        },
        {
          title: "Managed social content",
          text: "With the Full Service Social add-on, we create and post your social content for you, including reels and shorts, so your brand stays consistently visible.",
        },
        {
          title: "Bilingual content",
          text: "We can produce content in English and Spanish, helping you connect with a bilingual customer base your competitors often overlook.",
        },
      ],
    },
    whoItsFor: {
      heading: "Who this is for",
      intro: "Social media and newsletter marketing is a fit if you:",
      bullets: [
        "Have customers who'd come back more often if you stayed in touch",
        "Struggle to post consistently because you're busy running the business",
        "Want to promote offers and updates to people who already know you",
        "Serve a bilingual community and want content that speaks to all of them",
      ],
    },
    faqs: [
      {
        q: "How does the monthly newsletter work?",
        a: "Each month you tell us the topic — a promotion, a seasonal update, a service spotlight, whatever fits your business. We write it, design it, and send it to your customer list. You stay top of mind with your customers without lifting a finger, and you keep full control over what gets featured.",
      },
      {
        q: "What's the social media planner tool?",
        a: "It's a scheduling tool included with every plan that lets you or your team plan and schedule posts across your social platforms from one place. With the Full Service Social add-on, we manage and post the content for you. On the other plans, you have the tool to do it yourself whenever you want.",
      },
      {
        q: "Do you create the social media content for me?",
        a: "With the Full Service Social add-on, yes — we create and post your content for you, including reels and shorts. On our other plans, you get the planner tool to schedule your own posts. We'll recommend the right level based on how hands-on you want to be.",
      },
      {
        q: "Can you produce content in Spanish?",
        a: "Yes. Bilingual content is available on every plan. In a market like the Rio Grande Valley, content in both English and Spanish helps you reach a wider customer base and connect with people your competitors often overlook.",
      },
      {
        q: "How is the newsletter different from email blasts?",
        a: "The newsletter is a planned, designed monthly piece focused on giving your customers something worth reading. Email and SMS broadcasts are timely, promotional sends — a flash sale or an announcement. They complement each other: the newsletter builds steady goodwill, broadcasts drive immediate action.",
      },
    ],
    related: ["lead-management", "local-seo", "google-business-profile"],
    hat: "Social Media Manager",
    includes: [
      "Monthly content calendar & captions",
      "1 edited reel every week",
      "1 branded post every week",
      "Stories made from your content",
      "Your branding on everything",
    ],
    startsAt: { plan: "Content Crew", price: "$297/mo", note: "we edit, you shoot" },
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export const serviceSlugs = services.map((s) => s.slug);
