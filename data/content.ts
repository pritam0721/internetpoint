import {
  Banknote, BadgeCheck, Bike, Briefcase, Camera, Car, ClipboardList, Clock,
  Copy, CreditCard, BookOpen, HandCoins, IdCard, Images, Landmark, Layers,
  LayoutGrid, Map, NotebookPen, Plane, Printer, ReceiptText, Smartphone, SmartphoneCharging, Stamp,
  Store, TrainFront, Headphones, Zap, type LucideIcon,
} from "lucide-react";

const PHONE = "9311557991";
const WA_NUMBER = `91${PHONE}`;

export const business = {
  name: "INTERNET POINT",
  tagline: "Solution Your All Digital Needs",
  owner: "Raja Da & Team",
  area: "Hasnabad-Taki",
  address: "Baral Villa",
  postal: "Hasnabad, West Bengal 743426",
  phoneDisplay: PHONE,
  tel: `tel:+${WA_NUMBER}`,
  whatsapp: `https://wa.me/${WA_NUMBER}`,
};

export const waLink = (service?: string) =>
  service
    ? `${business.whatsapp}?text=${encodeURIComponent(`Hi Internet Point, I need help with ${service}.`)}`
    : business.whatsapp;

// Taken from the Google Maps listing "INTERNET POINT, Baral Villa".
export const maps = {
  placeId: "ChIJAQDD8R39AToRaN2aK5lLrn0",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=Internet+Point%2C+Baral+Villa%2C+Hasnabad+743426&destination_place_id=ChIJAQDD8R39AToRaN2aK5lLrn0",
  listing:
    "https://www.google.com/maps/search/?api=1&query=Internet+Point+Baral+Villa+Hasnabad&query_place_id=ChIJAQDD8R39AToRaN2aK5lLrn0",
  embed: "https://www.google.com/maps?q=22.5692459,88.916696&z=17&output=embed",
};

// Google rating as checked on 27 Dec 2026. Update these two numbers from time to time.
export const rating = { score: 4.5, count: 53 };

export const navLinks = [
  { label: "Services", id: "services" },
  { label: "Reviews", id: "reviews" },
  { label: "Location", id: "location" },
];

export const heroStats: { label: string; icon: LucideIcon }[] = [
  { label: "10+ Years Experience", icon: BadgeCheck },
  { label: "All Govt & Private Services", icon: Landmark },
  { label: "Fast & Trusted Support", icon: Zap },
];

export type CategoryId = "govt" | "banking" | "travel" | "print";

export const categories: { id: CategoryId; label: string; icon: LucideIcon }[] = [
  { id: "govt", label: "Govt & Online Forms", icon: Landmark },
  { id: "banking", label: "Banking, Bills & Insurance", icon: Banknote },
  { id: "travel", label: "Travel Booking", icon: Plane },
  { id: "print", label: "Print, Studio & Mobile", icon: Printer },
];

export const allTab = { id: "all" as const, label: "All Services", icon: LayoutGrid };

export type Service = {
  name: string;
  category: CategoryId;
  icon: LucideIcon;
  /** Extra words people might type into the search box. */
  keywords?: string;
};

export const services: Service[] = [
  { category: "govt", name: "PAN Card", icon: IdCard },
  { category: "govt", name: "Passport", icon: BookOpen },
  { category: "govt", name: "Form Fill Up", icon: ClipboardList, keywords: "online application" },
  { category: "govt", name: "Udyam Aadhaar Certificate (MSME)", icon: Briefcase, keywords: "business registration adhar" },
  { category: "govt", name: "Trade License & P-Tax", icon: Store, keywords: "professional tax licence" },
  { category: "govt", name: "Land Tax (Khajna) & Land Records (Parcha)", icon: Map, keywords: "khajana porcha" },
  { category: "govt", name: "Various Government & Private Services", icon: Landmark, keywords: "other" },

  { category: "banking", name: "Cash Withdrawal via Aadhaar Card & ATM Card", icon: Banknote, keywords: "money adhar aeps" },
  { category: "banking", name: "Money Transfer", icon: HandCoins, keywords: "send" },
  { category: "banking", name: "Electricity Bill Payment", icon: ReceiptText, keywords: "current bill light" },
  { category: "banking", name: "Bike Insurance", icon: Bike, keywords: "two wheeler" },
  { category: "banking", name: "Car Insurance", icon: Car, keywords: "four wheeler vehicle" },
  { category: "banking", name: "Mobile & Dish TV Recharge", icon: SmartphoneCharging, keywords: "dth" },

  { category: "travel", name: "Train Tickets", icon: TrainFront, keywords: "railway rail" },
  { category: "travel", name: "Flight Tickets", icon: Plane, keywords: "air" },

  { category: "print", name: "Photo", icon: Camera, keywords: "passport size studio print" },
  { category: "print", name: "PVC Card", icon: CreditCard, keywords: "print id" },
  { category: "print", name: "Xerox / Photocopy", icon: Copy, keywords: "print" },
  { category: "print", name: "Lamination", icon: Layers },
  { category: "print", name: "Spiral Binding", icon: NotebookPen },
  { category: "print", name: "Rubber Stamp", icon: Stamp, keywords: "seal" },
  { category: "print", name: "Custom Mobile Back Skin (with your own photo)", icon: Images, keywords: "cover sticker" },
  { category: "print", name: "All Mobile Accessories", icon: Headphones, keywords: "charger earphone" },
];

export type Review = {
  name: string;
  meta: string;
  localGuide?: boolean;
  text: string;
};

export const reviews: Review[] = [
  { name: "Sudeshna", meta: "1 review · a year ago", text: "First of all Raja Daa is very humble and helpful person. Service just amazingly good...." },
  { name: "Sudipto Mondal", meta: "48 reviews · 2 years ago", localGuide: true, text: "The service from Raja and his team is outstanding. Very helpful and have solid knowledge about all related government websites. All the best wishes" },
  { name: "Subhrajit Mondal", meta: "1 review · 7 years ago", text: "internet point provides a complete computer facility or unit to customer. They add extra comfort to customer's internet surfing activity. They are to print, data encode, troubleshoot internet problems, data entry, train ticket booking, hotel booking etc." },
  { name: "Sabita Mondal", meta: "1 review · 8 years ago", text: "Very Good Service. Very fast work." },
  { name: "Arpan Ghosh", meta: "3 reviews · 7 years ago", localGuide: true, text: "Good service.. And also helpful for fnd circle.... Night time awsm service...." },
  { name: "Sayani Pal", meta: "1 review · 8 years ago", text: "Very Good Service, Best Internet Shop In Hasnabad-Taki." },
  { name: "Subrata Mondal", meta: "1 review · 8 years ago", text: "Very Advanced Service. Very Good" },
  { name: "Gautam Biswas", meta: "2 reviews · 6 years ago", text: "This place is a solution of overall facilities also behave of owner, much much appreciated." },
];

// The two quotes are shown for the group, not pinned to one person.
export const moreReviews = {
  names: ["Bapi Mondal", "Biswajit Dey", "Kalimohan Mondal"],
  quotes: ["Very Good Service", "Very nice work. Service is also better"],
};

export const reasons: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "10+ Years Experience", text: "Deep knowledge of government portals and online applications.", icon: BadgeCheck },
  { title: "Fast & Humble Service", text: "Personal guidance from Raja Da and team.", icon: Smartphone },
  { title: "One-Stop Digital Hub", text: "From land records and travel tickets to custom mobile skins.", icon: LayoutGrid },
  { title: "Extended Support", text: "Reliable help when you need it most.", icon: Clock },
];
