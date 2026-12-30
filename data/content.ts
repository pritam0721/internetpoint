import {
  Banknote, BadgeCheck, Bike, Briefcase, Camera, Car, ClipboardList, Clock, Coffee, Copy, CreditCard,
  BookOpen, HandCoins, IdCard, Images, Landmark, Layers, LayoutGrid, Map, NotebookPen, Plane, Printer,
  ReceiptText, Smartphone, SmartphoneCharging, Stamp, Store, TrainFront, Headphones, Sticker, Handshake,
  type LucideIcon,
} from "lucide-react";
import type { Lang, Text } from "@/lib/text";

const PHONE = "9311557991";
const WA_NUMBER = `91${PHONE}`;

export const business = {
  name: "INTERNET POINT",
  tagline: { en: "Solution Your All Digital Needs", bn: "আপনার সব ডিজিটাল প্রয়োজনের সমাধান" },
  owner: { en: "Raja Da & Team", bn: "রাজা দা ও টিম" },
  address: { en: "Baral Villa, Hasnabad-Taki", bn: "বড়াল ভিলা, হাসনাবাদ-টাকি" },
  postal: { en: "Hasnabad, West Bengal 743426", bn: "হাসনাবাদ, পশ্চিমবঙ্গ ৭৪৩৪২৬" },
  phoneDisplay: PHONE,
  tel: `tel:+${WA_NUMBER}`,
  whatsapp: `https://wa.me/${WA_NUMBER}`,
};

/** WhatsApp link with a message already typed in the visitor's language. */
export function waLink(lang: Lang, service?: string) {
  const message = service
    ? lang === "bn"
      ? `নমস্কার Internet Point, আমার "${service}" বিষয়ে সাহায্য দরকার।`
      : `Hi Internet Point, I need help with ${service}.`
    : lang === "bn"
      ? "নমস্কার Internet Point, আমার একটি প্রশ্ন আছে।"
      : "Hi Internet Point, I have a question.";
  return `${business.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const waText = (message: string) => `${business.whatsapp}?text=${encodeURIComponent(message)}`;

// Taken from the Google Maps listing "INTERNET POINT, Baral Villa".
export const maps = {
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=Internet+Point%2C+Baral+Villa%2C+Hasnabad+743426&destination_place_id=ChIJAQDD8R39AToRaN2aK5lLrn0",
  listing:
    "https://www.google.com/maps/search/?api=1&query=Internet+Point+Baral+Villa+Hasnabad&query_place_id=ChIJAQDD8R39AToRaN2aK5lLrn0",
  embed: "https://www.google.com/maps?q=22.5692459,88.916696&z=17&output=embed",
};

// Google rating as checked on 27 Dec 2026. Update these two numbers from time to time.
export const rating = { score: 4.5, count: 53 };

/** The five primary sections. Recent Updates is reached with its own button. */
export const navLinks: { id: string; label: Text }[] = [
  { id: "home", label: { en: "Home", bn: "হোম" } },
  { id: "service", label: { en: "Service", bn: "পরিষেবা" } },
  { id: "product", label: { en: "Product", bn: "পণ্য" } },
  { id: "about", label: { en: "About", bn: "পরিচিতি" } },
  { id: "contact", label: { en: "Contact Us", bn: "যোগাযোগ" } },
];

export type CategoryId = "govt" | "banking" | "travel" | "print";

export const categories: { id: CategoryId; label: Text; icon: LucideIcon }[] = [
  { id: "print", label: { en: "Print, Studio & Mobile", bn: "প্রিন্ট, স্টুডিও ও মোবাইল" }, icon: Printer },
  { id: "govt", label: { en: "Govt & Online Forms", bn: "সরকারি ও অনলাইন ফর্ম" }, icon: Landmark },
  { id: "banking", label: { en: "Banking, Bills & Insurance", bn: "ব্যাংকিং, বিল ও বিমা" }, icon: Banknote },
  { id: "travel", label: { en: "Travel Booking", bn: "টিকিট বুকিং" }, icon: Plane },
];

export const allTab = { id: "all" as const, label: { en: "All Services", bn: "সব পরিষেবা" }, icon: LayoutGrid };

export type Service = {
  id: string;
  category: CategoryId;
  icon: LucideIcon;
  name: Text;
  summary: Text;
  /** What the customer should usually bring or send. */
  docs: Text[];
  note?: Text;
  /** Overrides the category's default timing line. */
  timing?: Text;
};

export const timingByCategory: Record<CategoryId, Text> = {
  govt: { en: "Depends on the government portal or office. We tell you where it stands.", bn: "সরকারি পোর্টাল বা অফিসের ওপর নির্ভর করে। আমরা অবস্থা জানিয়ে দিই।" },
  banking: { en: "Depends on bank and server availability.", bn: "ব্যাংক ও সার্ভার চালু থাকার ওপর নির্ভর করে।" },
  travel: { en: "Depends on seat availability at the time of booking.", bn: "বুকিংয়ের সময় সিট খালি থাকার ওপর নির্ভর করে।" },
  print: { en: "Ask us how soon it can be ready.", bn: "কত তাড়াতাড়ি তৈরি হবে, আমাদের জিজ্ঞাসা করুন।" },
};

// Reusable document lines
const aadhaar = { en: "Aadhaar card", bn: "আধার কার্ড" };
const pan = { en: "PAN card", bn: "প্যান কার্ড" };
const photo = { en: "Passport-size photograph", bn: "পাসপোর্ট সাইজের ছবি" };
const idProof = { en: "Photo ID proof (Aadhaar or voter card)", bn: "ছবিসহ পরিচয়পত্র (আধার বা ভোটার কার্ড)" };
const mobile = { en: "Mobile number (for OTP)", bn: "মোবাইল নম্বর (OTP-র জন্য)" };
const phoneModel = { en: "Exact phone model name", bn: "ফোনের সঠিক মডেলের নাম" };
const clearPhoto = { en: "Your photo, as the original file (not a screenshot)", bn: "আপনার ছবি, আসল ফাইলটি (স্ক্রিনশট নয়)" };
const sendTip = { en: "On WhatsApp, send the photo as a “Document” so it stays sharp.", bn: "হোয়াটসঅ্যাপে ছবি “Document” হিসেবে পাঠান, তাহলে ছবি ঝাপসা হবে না।" };

export const services: Service[] = [
  // Print, studio and mobile
  { id: "mug-printing", category: "print", icon: Coffee,
    name: { en: "Mug Printing", bn: "মগ প্রিন্টিং" },
    summary: { en: "Your photo, name or message printed on a new mug. A good gift for birthdays and anniversaries.", bn: "নতুন মগে আপনার ছবি, নাম বা শুভেচ্ছা বার্তা ছাপা। জন্মদিন বা বার্ষিকীর দারুণ উপহার।" },
    docs: [clearPhoto, { en: "Name or message to print, if any", bn: "নাম বা বার্তা ছাপাতে চাইলে সেটি" }],
    note: sendTip },
  { id: "back-cover-printing", category: "print", icon: Smartphone,
    name: { en: "Back Cover Printing", bn: "ব্যাক কভার প্রিন্টিং" },
    summary: { en: "A phone back cover printed with your own photo or design.", bn: "আপনার নিজের ছবি বা ডিজাইন দিয়ে ছাপা ফোনের ব্যাক কভার।" },
    docs: [phoneModel, clearPhoto, { en: "Text to add, if any", bn: "কোনো লেখা যোগ করতে চাইলে সেটি" }],
    note: sendTip },
  { id: "mobile-back-skin", category: "print", icon: Sticker,
    name: { en: "Custom Mobile Back Skin (with your own photo)", bn: "কাস্টম মোবাইল ব্যাক স্কিন (নিজের ছবি দিয়ে)" },
    summary: { en: "A thin printed skin that sticks to the back of your phone.", bn: "ফোনের পিছনে লাগানোর পাতলা ছাপানো স্কিন।" },
    docs: [phoneModel, clearPhoto, { en: "Bring the phone for fitting", bn: "লাগানোর জন্য ফোনটি সঙ্গে আনুন" }] },
  { id: "photo", category: "print", icon: Camera,
    name: { en: "Photo", bn: "ফটো" },
    summary: { en: "Passport and other size photographs.", bn: "পাসপোর্ট ও অন্যান্য সাইজের ছবি।" },
    docs: [{ en: "No documents needed", bn: "কোনো নথি লাগে না" }, { en: "Tell us the size or the form it is for", bn: "কোন সাইজ বা কোন ফর্মের জন্য, জানান" }] },
  { id: "pvc-card", category: "print", icon: CreditCard,
    name: { en: "PVC Card", bn: "পিভিসি কার্ড" },
    summary: { en: "Durable plastic card printing.", bn: "টেকসই প্লাস্টিক কার্ড প্রিন্ট।" },
    docs: [{ en: "Clear scan or design file of the card", bn: "কার্ডের পরিষ্কার স্ক্যান বা ডিজাইন ফাইল" }],
    note: { en: "For Aadhaar, only the PVC card ordered from UIDAI is official. We can help you order it.", bn: "আধারের ক্ষেত্রে শুধু UIDAI থেকে অর্ডার করা পিভিসি কার্ডই বৈধ। অর্ডার করতে আমরা সাহায্য করতে পারি।" } },
  { id: "xerox", category: "print", icon: Copy,
    name: { en: "Xerox / Photocopy", bn: "জেরক্স / ফটোকপি" },
    summary: { en: "Photocopies and printouts.", bn: "ফটোকপি ও প্রিন্টআউট।" },
    docs: [{ en: "The original paper, or the file to print", bn: "আসল কাগজ, অথবা যে ফাইল প্রিন্ট হবে" }] },
  { id: "lamination", category: "print", icon: Layers,
    name: { en: "Lamination", bn: "ল্যামিনেশন" },
    summary: { en: "Protect certificates and papers from water and tearing.", bn: "সার্টিফিকেট ও কাগজ জল ও ছেঁড়া থেকে বাঁচান।" },
    docs: [{ en: "The paper you want laminated", bn: "যে কাগজ ল্যামিনেট করতে চান" }],
    note: { en: "Some official papers should not be laminated. Ask us if unsure.", bn: "কিছু সরকারি কাগজ ল্যামিনেট করা উচিত নয়। সন্দেহ থাকলে জিজ্ঞাসা করুন।" } },
  { id: "spiral-binding", category: "print", icon: NotebookPen,
    name: { en: "Spiral Binding", bn: "স্পাইরাল বাইন্ডিং" },
    summary: { en: "Binding for projects, notes and reports.", bn: "প্রজেক্ট, নোট ও রিপোর্ট বাঁধাই।" },
    docs: [{ en: "Pages arranged in order, or the file", bn: "পরপর সাজানো পাতা, অথবা ফাইল" }] },
  { id: "rubber-stamp", category: "print", icon: Stamp,
    name: { en: "Rubber Stamp", bn: "রাবার স্ট্যাম্প" },
    summary: { en: "Stamps for shops, offices and individuals.", bn: "দোকান, অফিস ও ব্যক্তিগত ব্যবহারের স্ট্যাম্প।" },
    docs: [{ en: "Exact wording to appear on the stamp", bn: "স্ট্যাম্পে যা লেখা থাকবে, হুবহু সেই লেখা" }, { en: "Business proof for a business stamp, if asked", bn: "ব্যবসার স্ট্যাম্পের জন্য ব্যবসার প্রমাণ, চাইলে" }] },
  { id: "mobile-accessories", category: "print", icon: Headphones,
    name: { en: "All Mobile Accessories", bn: "সব রকম মোবাইল অ্যাক্সেসরিজ" },
    summary: { en: "Chargers, earphones, covers and more.", bn: "চার্জার, ইয়ারফোন, কভার ও আরও অনেক কিছু।" },
    docs: [phoneModel],
    timing: { en: "Ask us what is in stock.", bn: "কী কী স্টকে আছে, জিজ্ঞাসা করুন।" } },

  // Government and online forms
  { id: "pan-card", category: "govt", icon: IdCard,
    name: { en: "PAN Card", bn: "প্যান কার্ড" },
    summary: { en: "New PAN application and corrections.", bn: "নতুন প্যান আবেদন ও সংশোধন।" },
    docs: [aadhaar, { en: "Separate date of birth proof: birth certificate, Class 10 certificate or passport", bn: "জন্মতারিখের আলাদা প্রমাণ: জন্ম শংসাপত্র, মাধ্যমিকের শংসাপত্র বা পাসপোর্ট" }, photo, mobile],
    note: { en: "Since 1 April 2026, Aadhaar is not accepted as date of birth proof. Your name should match your Aadhaar.", bn: "১ এপ্রিল ২০২৬ থেকে জন্মতারিখের প্রমাণ হিসেবে আধার গ্রহণ করা হয় না। আপনার নাম আধারের সঙ্গে মিলতে হবে।" } },
  { id: "passport", category: "govt", icon: BookOpen,
    name: { en: "Passport", bn: "পাসপোর্ট" },
    summary: { en: "Online application and appointment for a new or renewed passport.", bn: "নতুন বা নবীকরণ পাসপোর্টের অনলাইন আবেদন ও অ্যাপয়েন্টমেন্ট।" },
    docs: [{ en: "Date of birth proof", bn: "জন্মতারিখের প্রমাণ" }, { en: "Present address proof", bn: "বর্তমান ঠিকানার প্রমাণ" }, idProof, { en: "Old passport, for renewal", bn: "নবীকরণের জন্য পুরনো পাসপোর্ট" }],
    note: { en: "The exact list depends on your case. Carry originals and copies to the appointment.", bn: "সঠিক তালিকা আপনার পরিস্থিতির ওপর নির্ভর করে। অ্যাপয়েন্টমেন্টে আসল ও কপি দুটোই নিয়ে যান।" } },
  { id: "form-fill-up", category: "govt", icon: ClipboardList,
    name: { en: "Form Fill Up", bn: "ফর্ম ফিল আপ" },
    summary: { en: "Job, school, college, scheme and other online forms.", bn: "চাকরি, স্কুল, কলেজ, প্রকল্প ও অন্যান্য অনলাইন ফর্ম।" },
    docs: [{ en: "The notice or form, if you have it", bn: "বিজ্ঞপ্তি বা ফর্ম, থাকলে" }, idProof, photo, { en: "Signature and required certificates", bn: "স্বাক্ষর ও প্রয়োজনীয় সার্টিফিকেট" }, mobile],
    note: { en: "Come before the last date. Portals get slow near deadlines.", bn: "শেষ তারিখের আগে আসুন। শেষ মুহূর্তে পোর্টাল ধীর হয়ে যায়।" } },
  { id: "udyam-msme", category: "govt", icon: Briefcase,
    name: { en: "Udyam Aadhaar Certificate (MSME)", bn: "উদ্যম আধার সার্টিফিকেট (MSME)" },
    summary: { en: "Udyam registration for your business.", bn: "আপনার ব্যবসার উদ্যম রেজিস্ট্রেশন।" },
    docs: [{ en: "Owner’s Aadhaar, with its linked mobile", bn: "মালিকের আধার ও তার সঙ্গে যুক্ত মোবাইল" }, pan, { en: "GSTIN, if the business has one", bn: "ব্যবসার GSTIN থাকলে" }, { en: "Business name, address, activity and bank details", bn: "ব্যবসার নাম, ঠিকানা, ধরন ও ব্যাংকের তথ্য" }] },
  { id: "trade-license", category: "govt", icon: Store,
    name: { en: "Trade License & P-Tax", bn: "ট্রেড লাইসেন্স ও পি-ট্যাক্স" },
    summary: { en: "New trade licence, renewal and professional tax.", bn: "নতুন ট্রেড লাইসেন্স, নবীকরণ ও পেশা কর।" },
    docs: [idProof, pan, { en: "Proof of business premises: deed, tax receipt or rent agreement", bn: "ব্যবসার জায়গার প্রমাণ: দলিল, করের রসিদ বা ভাড়ার চুক্তি" }, photo, { en: "Old licence, for renewal", bn: "নবীকরণের জন্য পুরনো লাইসেন্স" }],
    note: { en: "Rules differ between gram panchayat and municipality areas.", bn: "গ্রাম পঞ্চায়েত ও পৌরসভা এলাকায় নিয়ম আলাদা।" } },
  { id: "land-records", category: "govt", icon: Map,
    name: { en: "Land Tax (Khajna) & Land Records (Parcha)", bn: "খাজনা ও জমির পর্চা" },
    summary: { en: "Pay land tax online and get land record copies.", bn: "অনলাইনে খাজনা জমা ও জমির রেকর্ডের কপি।" },
    docs: [{ en: "District, block and mouza name", bn: "জেলা, ব্লক ও মৌজার নাম" }, { en: "Khatian number and plot (dag) number", bn: "খতিয়ান নম্বর ও দাগ নম্বর" }, { en: "Last Khajna receipt, if any", bn: "আগের খাজনার রসিদ, থাকলে" }, mobile] },
  { id: "other-services", category: "govt", icon: Landmark,
    name: { en: "Various Government & Private Services", bn: "বিভিন্ন সরকারি ও বেসরকারি পরিষেবা" },
    summary: { en: "Not listed here? Ask us.", bn: "তালিকায় নেই? আমাদের জিজ্ঞাসা করুন।" },
    docs: [idProof, { en: "Any letter or old paper about the matter", bn: "বিষয়টি নিয়ে কোনো চিঠি বা পুরনো কাগজ" }] },

  // Banking, bills and insurance
  { id: "cash-withdrawal", category: "banking", icon: Banknote,
    name: { en: "Cash Withdrawal via Aadhaar Card & ATM Card", bn: "আধার ও ATM কার্ডে টাকা তোলা" },
    summary: { en: "Withdraw cash without going to a bank branch.", bn: "ব্যাংকে না গিয়েই টাকা তুলুন।" },
    docs: [{ en: "Aadhaar number linked to your bank account, or your ATM card", bn: "ব্যাংক অ্যাকাউন্টে যুক্ত আধার নম্বর, অথবা ATM কার্ড" }],
    note: { en: "The account holder must come in person. Enter your PIN yourself and never tell anyone your PIN or OTP.", bn: "অ্যাকাউন্টধারীকে নিজে আসতে হবে। PIN নিজে দিন, কাউকে PIN বা OTP বলবেন না।" } },
  { id: "money-transfer", category: "banking", icon: HandCoins,
    name: { en: "Money Transfer", bn: "টাকা পাঠানো" },
    summary: { en: "Send money to a bank account.", bn: "ব্যাংক অ্যাকাউন্টে টাকা পাঠান।" },
    docs: [{ en: "Receiver’s name, account number and IFSC", bn: "প্রাপকের নাম, অ্যাকাউন্ট নম্বর ও IFSC" }, { en: "Your mobile number", bn: "আপনার মোবাইল নম্বর" }, { en: "ID proof, if asked", bn: "পরিচয়পত্র, চাইলে" }] },
  { id: "electricity-bill", category: "banking", icon: ReceiptText,
    name: { en: "Electricity Bill Payment", bn: "ইলেকট্রিক বিল জমা" },
    summary: { en: "Pay your electricity bill and get a receipt.", bn: "বিদ্যুতের বিল জমা দিন ও রসিদ নিন।" },
    docs: [{ en: "Latest bill or Consumer ID", bn: "শেষ বিল বা কনজিউমার আইডি" }] },
  { id: "bike-insurance", category: "banking", icon: Bike,
    name: { en: "Bike Insurance", bn: "বাইক বিমা" },
    summary: { en: "New and renewal two-wheeler insurance.", bn: "দু-চাকার নতুন ও নবীকরণ বিমা।" },
    docs: [{ en: "Registration certificate (RC)", bn: "রেজিস্ট্রেশন সার্টিফিকেট (RC)" }, { en: "Previous policy, if any", bn: "আগের পলিসি, থাকলে" }, idProof, { en: "PUC certificate, if asked", bn: "PUC সার্টিফিকেট, চাইলে" }] },
  { id: "car-insurance", category: "banking", icon: Car,
    name: { en: "Car Insurance", bn: "গাড়ির বিমা" },
    summary: { en: "New and renewal car insurance.", bn: "গাড়ির নতুন ও নবীকরণ বিমা।" },
    docs: [{ en: "Registration certificate (RC)", bn: "রেজিস্ট্রেশন সার্টিফিকেট (RC)" }, { en: "Previous policy, if any", bn: "আগের পলিসি, থাকলে" }, idProof, { en: "PUC certificate, if asked", bn: "PUC সার্টিফিকেট, চাইলে" }] },
  { id: "recharge", category: "banking", icon: SmartphoneCharging,
    name: { en: "Mobile & Dish TV Recharge", bn: "মোবাইল ও ডিশ টিভি রিচার্জ" },
    summary: { en: "Prepaid mobile and DTH recharge.", bn: "প্রিপেড মোবাইল ও DTH রিচার্জ।" },
    docs: [{ en: "Mobile number or DTH subscriber ID", bn: "মোবাইল নম্বর বা DTH সাবস্ক্রাইবার আইডি" }] },

  // Travel
  { id: "train-tickets", category: "travel", icon: TrainFront,
    name: { en: "Train Tickets", bn: "ট্রেনের টিকিট" },
    summary: { en: "Railway reservation booking.", bn: "রেলের রিজার্ভেশন বুকিং।" },
    docs: [{ en: "Passenger names, ages and gender", bn: "যাত্রীদের নাম, বয়স ও লিঙ্গ" }, { en: "Travel date and stations", bn: "যাত্রার তারিখ ও স্টেশন" }, mobile, { en: "ID proof to carry while travelling", bn: "যাত্রার সময় সঙ্গে রাখার পরিচয়পত্র" }],
    note: { en: "Tatkal tickets have extra ID checks. Ask us before the booking day.", bn: "তৎকাল টিকিটে বাড়তি পরিচয় যাচাই হয়। বুকিংয়ের আগের দিনই জেনে নিন।" } },
  { id: "flight-tickets", category: "travel", icon: Plane,
    name: { en: "Flight Tickets", bn: "ফ্লাইটের টিকিট" },
    summary: { en: "Domestic and international flight booking.", bn: "দেশ ও বিদেশের ফ্লাইট বুকিং।" },
    docs: [{ en: "Names exactly as on the ID", bn: "পরিচয়পত্রে যেমন আছে, হুবহু সেই নাম" }, { en: "Travel date and route", bn: "যাত্রার তারিখ ও রুট" }, { en: "Photo ID (passport for international)", bn: "ছবিসহ পরিচয়পত্র (বিদেশে যেতে পাসপোর্ট)" }, { en: "Mobile number and email", bn: "মোবাইল নম্বর ও ইমেল" }] },
];

export const getService = (id: string) => services.find((s) => s.id === id);

/** Things you take home. Each opens the same detail pop-up as its service. */
export const products: { serviceId: string; image?: string; blurb: Text }[] = [
  { serviceId: "mug-printing", image: "/posters/mug.webp", blurb: { en: "A photo you love, on the mug you use every morning.", bn: "প্রিয় ছবিটি থাকুক রোজ সকালের চায়ের মগে।" } },
  { serviceId: "back-cover-printing", image: "/posters/cover.webp", blurb: { en: "A cover nobody else has, made from your own photo.", bn: "আপনার নিজের ছবিতে তৈরি কভার, যা আর কারও নেই।" } },
  { serviceId: "mobile-back-skin", blurb: { en: "A slim printed skin for the back of your phone.", bn: "ফোনের পিছনের জন্য পাতলা ছাপানো স্কিন।" } },
  { serviceId: "pvc-card", blurb: { en: "Sturdy printed cards that fit your wallet.", bn: "ওয়ালেটে রাখার মতো মজবুত ছাপানো কার্ড।" } },
  { serviceId: "rubber-stamp", blurb: { en: "Made to your wording.", bn: "আপনার দেওয়া লেখা অনুযায়ী তৈরি।" } },
  { serviceId: "mobile-accessories", blurb: { en: "Chargers, earphones and covers over the counter.", bn: "চার্জার, ইয়ারফোন ও কভার দোকানেই পাবেন।" } },
];

export type Review = { name: string; meta: Text; localGuide?: boolean; text: string };

const meta = (en: string, bn: string): Text => ({ en, bn });

// Quotes stay exactly as the customers wrote them.
export const reviews: Review[] = [
  { name: "Sudeshna", meta: meta("1 review · a year ago", "১টি রিভিউ · এক বছর আগে"), text: "First of all Raja Daa is very humble and helpful person. Service just amazingly good...." },
  { name: "Sudipto Mondal", meta: meta("48 reviews · 2 years ago", "৪৮টি রিভিউ · ২ বছর আগে"), localGuide: true, text: "The service from Raja and his team is outstanding. Very helpful and have solid knowledge about all related government websites. All the best wishes" },
  { name: "Subhrajit Mondal", meta: meta("1 review · 7 years ago", "১টি রিভিউ · ৭ বছর আগে"), text: "internet point provides a complete computer facility or unit to customer. They add extra comfort to customer's internet surfing activity. They are to print, data encode, troubleshoot internet problems, data entry, train ticket booking, hotel booking etc." },
  { name: "Sabita Mondal", meta: meta("1 review · 8 years ago", "১টি রিভিউ · ৮ বছর আগে"), text: "Very Good Service. Very fast work." },
  { name: "Arpan Ghosh", meta: meta("3 reviews · 7 years ago", "৩টি রিভিউ · ৭ বছর আগে"), localGuide: true, text: "Good service.. And also helpful for fnd circle.... Night time awsm service...." },
  { name: "Sayani Pal", meta: meta("1 review · 8 years ago", "১টি রিভিউ · ৮ বছর আগে"), text: "Very Good Service, Best Internet Shop In Hasnabad-Taki." },
  { name: "Subrata Mondal", meta: meta("1 review · 8 years ago", "১টি রিভিউ · ৮ বছর আগে"), text: "Very Advanced Service. Very Good" },
  { name: "Gautam Biswas", meta: meta("2 reviews · 6 years ago", "২টি রিভিউ · ৬ বছর আগে"), text: "This place is a solution of overall facilities also behave of owner, much much appreciated." },
];

// The two quotes are shown for the group, not pinned to one person.
export const moreReviews = {
  names: ["Bapi Mondal", "Biswajit Dey", "Kalimohan Mondal"],
  quotes: ["Very Good Service", "Very nice work. Service is also better"],
};

export const reasons: { title: Text; text: Text; icon: LucideIcon }[] = [
  { icon: BadgeCheck, title: { en: "10+ Years Experience", bn: "১০ বছরেরও বেশি অভিজ্ঞতা" }, text: { en: "Deep knowledge of government portals and online applications.", bn: "সরকারি পোর্টাল ও অনলাইন আবেদনে গভীর অভিজ্ঞতা।" } },
  { icon: Handshake, title: { en: "Fast & Humble Service", bn: "দ্রুত ও আন্তরিক পরিষেবা" }, text: { en: "Personal guidance from Raja Da and team.", bn: "রাজা দা ও টিমের কাছ থেকে নিজে হাতে সাহায্য।" } },
  { icon: LayoutGrid, title: { en: "One-Stop Digital Hub", bn: "এক জায়গাতেই সব ডিজিটাল কাজ" }, text: { en: "From land records and travel tickets to custom mobile skins.", bn: "জমির রেকর্ড, ট্রেনের টিকিট থেকে কাস্টম মোবাইল স্কিন পর্যন্ত।" } },
  { icon: Clock, title: { en: "Extended Support", bn: "দরকারে পাশে" }, text: { en: "Reliable help when you need it most.", bn: "যখন সবচেয়ে দরকার, তখন ভরসাযোগ্য সাহায্য।" } },
];
