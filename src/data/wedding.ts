import bride from "@/assets/bride.jpg";
import groom from "@/assets/groom.jpg";
import c1 from "@/assets/couple1.jpg";
import c2 from "@/assets/couple2.jpg";
import c3 from "@/assets/couple3.jpg";
import c4 from "@/assets/couple4.jpg";

export const weddingData = {
  brideName: "Aarohi",
  groomName: "Vihaan",
  monogram: "A&V",
  weddingDate: "2027-02-14T18:00:00+05:30",
  displayDate: "Sunday, 14 February 2027",
  city: "Jaipur, Rajasthan",
  bride: {
    photo: bride,
    bio: "A painter of quiet mornings and keeper of pressed flowers, Aarohi finds poetry in old bookshops and monsoon rain.",
    family: "Daughter of Mrs. Meera & Mr. Anil Sharma",
  },
  groom: {
    photo: groom,
    bio: "An architect who sketches on napkins and hums old Kishore songs, Vihaan believes every home begins with a story.",
    family: "Son of Mrs. Kavita & Mr. Rajesh Malhotra",
  },
  blessing:
    "Two souls, one journey — may their love be as enduring as the stars and as gentle as the morning light.",
  thankYou:
    "Your presence is the most treasured gift. With grateful hearts, our families invite you to share in the beginning of our forever.",
};

export const venueData = {
  name: "The Heritage Palace",
  address: "Amer Road, Near Jal Mahal, Jaipur, Rajasthan 302002",
  time: "6:00 PM onwards",
  mapQuery: "Jal Mahal, Jaipur",
  details: [
    { label: "Parking", text: "Valet parking available at the main gate." },
    { label: "Stay", text: "Rooms reserved at the palace — mention the wedding when booking." },
    { label: "Airport", text: "Jaipur International Airport, 25 km (approx. 45 min)." },
    { label: "Railway", text: "Jaipur Junction, 12 km (approx. 30 min)." },
  ],
};

export type WeddingEvent = {
  name: string;
  date: string;
  time: string;
  venue: string;
  icon: "leaf" | "hand" | "music" | "rings" | "glass";
  dressCode?: string;
  notes?: string;
};

export const eventsData: WeddingEvent[] = [
  {
    name: "Haldi",
    date: "12 Feb 2027",
    time: "10:00 AM",
    venue: "Palace Courtyard",
    icon: "leaf",
    dressCode: "Shades of yellow",
    notes: "Expect turmeric — wear something you love but don't mind staining.",
  },
  {
    name: "Mehendi",
    date: "12 Feb 2027",
    time: "4:00 PM",
    venue: "Rose Garden Lawn",
    icon: "hand",
    dressCode: "Greens & pastels",
    notes: "Henna artists for all guests. Light snacks and chai served.",
  },
  {
    name: "Sangeet",
    date: "13 Feb 2027",
    time: "7:30 PM",
    venue: "Durbar Hall",
    icon: "music",
    dressCode: "Festive glamour",
    notes: "An evening of music and family performances.",
  },
  {
    name: "Wedding Ceremony",
    date: "14 Feb 2027",
    time: "6:00 PM",
    venue: "Mandap, Lake Terrace",
    icon: "rings",
    dressCode: "Traditional Indian",
    notes: "Pheras begin at the auspicious muhurat, 7:15 PM.",
  },
  {
    name: "Reception",
    date: "15 Feb 2027",
    time: "8:00 PM",
    venue: "Grand Ballroom",
    icon: "glass",
    dressCode: "Black tie / Indo-western",
    notes: "Dinner and dancing under the chandeliers.",
  },
];

export const storyData = [
  {
    date: "June 2019",
    title: "A Borrowed Book",
    text: "At a tiny café in Pune, Vihaan asked to borrow the novel Aarohi was reading. He returned it a week later with a note tucked inside.",
    photo: c2,
  },
  {
    date: "March 2021",
    title: "Letters Across Cities",
    text: "Mumbai and Delhi kept them apart, so they wrote — real letters, sealed and stamped, every single week.",
    photo: c4,
  },
  {
    date: "November 2025",
    title: "The Question",
    text: "Beneath the arches of Amer, at golden hour, he asked. She said yes before he finished.",
    photo: c1,
  },
];

export const galleryData = [
  {
    src: c1,
    alt: "Aarohi and Vihaan walking through a palace courtyard",
    caption: "Amer, golden hour",
  },
  { src: bride, alt: "Portrait of Aarohi in the garden", caption: "Aarohi" },
  { src: c2, alt: "The couple laughing over coffee", caption: "Where it began" },
  {
    src: c3,
    alt: "The couple holding hands beneath a marigold arch",
    caption: "Under the marigolds",
  },
  { src: groom, alt: "Portrait of Vihaan in an ivory sherwani", caption: "Vihaan" },
  { src: c4, alt: "Henna hands and a ring resting on old letters", caption: "Our letters" },
];

export type WeddingContact = {
  side: string;
  name: string;
  phone: string;
  whatsapp: string;
  email: string;
};

export const contactsData: WeddingContact[] = [
  {
    side: "Bride's Side",
    name: "Mr. Anil Sharma",
    phone: "+91 98290 11223",
    whatsapp: "919829011223",
    email: "anil.sharma@example.com",
  },
  {
    side: "Groom's Side",
    name: "Mr. Rajesh Malhotra",
    phone: "+91 98110 44556",
    whatsapp: "919811044556",
    email: "rajesh.malhotra@example.com",
  },
  {
    side: "Wedding Coordinator",
    name: "Ms. Priya Nair",
    phone: "+91 99300 77889",
    whatsapp: "919930077889",
    email: "priya@heritageweddings.example.com",
  },
];
