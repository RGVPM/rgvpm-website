/**
 * The 40 checks on /free-tools/google-business-profile-checklist.
 *
 * Item ids are saved in the visitor's localStorage, so never rename an id
 * once it's live (a renamed id silently unticks that box for everyone).
 * The first FREE_GROUPS groups are free to read; the rest sit behind the
 * email gate.
 */

export interface GbpItem {
  id: string;
  text: string;
  why: string;
}

export interface GbpGroup {
  title: string;
  items: GbpItem[];
}

export const GBP_FREE_GROUPS = 2;

export const GBP_GROUPS: GbpGroup[] = [
  {
    title: "Set up and verify",
    items: [
      { id: "owner", text: "You are the owner of the profile.", why: "Use a Google account the spa controls, not a past agency's or a former employee's. If someone else owns it, request ownership through Google Business Profile." },
      { id: "managers", text: "Staff and vendors are added as managers, not given your password.", why: "In your profile settings, open People and access and add each person with their own Google account. Remove anyone who no longer works with you." },
      { id: "verified", text: "The profile is verified.", why: "An unverified profile may not show up fully in Google Search and Maps. Google walks you through verification, often with a short video." },
    ],
  },
  {
    title: "Name, address and phone",
    items: [
      { id: "name-exact", text: "The business name matches your sign exactly.", why: "Use your real name as patients see it on your sign, website and receipts." },
      { id: "name-no-keywords", text: "No extra keywords or city in the name.", why: "\"[Spa Name] Botox Filler [City]\" breaks Google's rules and can get the profile suspended. Use the real name only." },
      { id: "address", text: "The address is exact, including the suite number.", why: "Write it the same way everywhere, down to \"Suite\" vs \"Ste.\"" },
      { id: "phone", text: "The phone number rings your front desk.", why: "Use your main line, the one staff answer during business hours." },
      { id: "nap-match", text: "Name, address and phone match your website, Yelp, Apple Business Connect, Bing Places and Facebook.", why: "When every listing matches, Google and AI tools can be sure they all describe the same business." },
    ],
  },
  {
    title: "Categories",
    items: [
      { id: "primary-category", text: "The primary category is \"Medical spa.\"", why: "The primary category carries the most weight. Pick the one that best describes the whole business." },
      { id: "secondary-categories", text: "Secondary categories match services you really offer.", why: "Examples: \"Skin care clinic,\" \"Laser hair removal service\" and \"Facial spa.\" Only add one if you offer it. Check every few months, since Google adds and renames categories." },
    ],
  },
  {
    title: "Hours",
    items: [
      { id: "regular-hours", text: "Regular hours are right for every day of the week.", why: "Wrong hours send patients to a locked door, and that turns into bad reviews." },
      { id: "holiday-hours", text: "Holiday hours are set before each holiday.", why: "Set them even if you're open as usual. Add training days, weather closures and late events as special hours too." },
    ],
  },
  {
    title: "Services and products",
    items: [
      { id: "services-listed", text: "Every treatment you offer is listed as a service.", why: "Use the names patients search, like \"Botox,\" \"Lip filler\" and \"Laser hair removal.\"" },
      { id: "service-descriptions", text: "Each service has a short description.", why: "One or two sentences: what it is and who it's for." },
      { id: "service-prices", text: "Prices or starting prices are added where you can.", why: "Patients compare prices before they call. A starting price answers their first question." },
      { id: "products", text: "Your top treatments or packages are added as products, with a photo.", why: "Products show as cards with a photo, which stand out on your profile." },
    ],
  },
  {
    title: "Booking link",
    items: [
      { id: "booking-link", text: "The appointment link opens your EMR's online booking page.", why: "Add it in the booking or appointment link field so patients can book without calling." },
      { id: "booking-test", text: "You tested the booking link on a phone.", why: "Tap it from your profile on your own phone and make sure it opens the right page." },
    ],
  },
  {
    title: "Photos",
    items: [
      { id: "logo-cover", text: "Your logo and a cover photo are uploaded.", why: "Use a clean logo and a cover photo of the spa itself, not stock art." },
      { id: "exterior-photos", text: "Outside photos show the building, sign and front door.", why: "These help new patients find the door on their first visit. Add one of the parking too." },
      { id: "interior-photos", text: "Inside photos show the lobby and real treatment rooms.", why: "Patients want to see where they'll be treated. Clean, bright, real rooms build trust." },
      { id: "team-photos", text: "Team photos show your real providers.", why: "Get each person's OK before you post their photo." },
      { id: "no-stock", text: "No stock photos.", why: "Real photos only. Stock photos look fake to patients." },
      { id: "monthly-photos", text: "New photos are added every month.", why: "Fresh photos show the profile is active and give patients a current look." },
    ],
  },
  {
    title: "Description",
    items: [
      { id: "description-length", text: "The description uses up to 750 characters.", why: "Google allows 750. Put the most important part in the first 250, since that part shows first." },
      { id: "description-content", text: "It says who you are, what you offer and where.", why: "Include your top treatments, who does them and their credentials, your city or neighborhood, and what makes you different." },
      { id: "description-rules", text: "No links, prices or sale wording in the description.", why: "Google's rules don't allow links or promotions in the description. Put offers in posts." },
    ],
  },
  {
    title: "Reviews",
    items: [
      { id: "ask-every-patient", text: "You ask every patient for a review, the same way.", why: "Asking only happy patients is review gating, and Google bans it. Use the review request texts template." },
      { id: "reply-all", text: "Every review gets a reply within 2 days.", why: "Good and bad. A reply shows future patients that someone is listening." },
      { id: "hipaa-replies", text: "Replies never confirm someone is a patient or mention their treatment.", why: "That's a HIPAA risk, even when the patient mentions it first." },
      { id: "no-incentives", text: "You never offer anything for a review.", why: "Google bans discounts, gifts and raffles for reviews." },
    ],
  },
  {
    title: "Posts",
    items: [
      { id: "weekly-post", text: "A new post goes up every week.", why: "An offer, an event, a new treatment or a team update. Short and real." },
      { id: "post-photo-button", text: "Each post has a real photo and a button.", why: "Use a button like \"Book\" or \"Learn more\" that links to the right page." },
    ],
  },
  {
    title: "Calls and questions",
    items: [
      { id: "calls", text: "The call button works and gets answered.", why: "Call your own profile from a different phone during business hours and see what happens." },
      { id: "questions", text: "Questions from the public are answered, if your profile shows them.", why: "Anyone can ask or answer there, so check it and give the correct answer. Not every profile shows this section now." },
    ],
  },
  {
    title: "Website link",
    items: [
      { id: "website-link", text: "The website link goes to your homepage or this location's page.", why: "If you have more than one location, link each profile to its own location page." },
      { id: "utm-tag", text: "The website link has a UTM tag.", why: "Add ?utm_source=google&utm_medium=organic&utm_campaign=gbp to the end of the link. Then your analytics can show visits that came from your profile." },
    ],
  },
  {
    title: "Monthly check",
    items: [
      { id: "performance", text: "You check the Performance numbers.", why: "Calls, website clicks, direction requests and bookings. Compare them to last month." },
      { id: "public-edits", text: "You check for edits by Google or the public.", why: "Anyone can suggest changes to your profile, and Google sometimes accepts them. Fix anything wrong, and report photos that aren't of your spa." },
      { id: "monthly-recheck", text: "Hours, booking link and services are still right.", why: "A two-minute look each month catches problems before patients do." },
    ],
  },
];

export const GBP_TOTAL = GBP_GROUPS.reduce((s, g) => s + g.items.length, 0);
