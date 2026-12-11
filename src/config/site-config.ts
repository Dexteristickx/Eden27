export type Theme = 'classic' | 'modern' | 'floral';

export const siteConfig = {
  coupleNames: "Ololade & Oluwadunsin",
  parentsInviting: "Mr & Mrs Opatoki  &  Apst & Rev’d (Mrs) Olufolaju",
  weddingDate: "February 20, 2027",
  weddingLocation: "Seliat Hall, Felele Road, Ibadan",
  venueFullAddress:
    "SELIAT HALL, Elder Olagbenjo Street, Lagelu, Ganiyu Bello Street, Felele Road, Ibadan, Oyo State",
  colorCode: "White & Green",
  receptionSeatCapacity: 300,
  theme: "classic" as Theme,

  rsvpContacts: [
    { name: "Dolapo", phone: "0906 449 9767", wa: "2349064499767" },
    { name: "Jeffery", phone: "0902 299 2955", wa: "2349022992955" },
    { name: "Samuel", phone: "0802 847 5535", wa: "2348028475535" },
  ],

  // Events
  events: [
    {
      id: "traditional",
      name: "Traditional Wedding (TRAD)",
      date: "2027-02-20",
      displayDate: "Saturday, February 20, 2027",
      time: "9:00 AM",
      venue: "SELIAT HALL",
      address: "Elder Olagbenjo Street, Lagelu, Ganiyu Bello Street, Felele Road, Ibadan",
      dressCode: "White & Green (Traditional Attire / Aso-Ebi)"
    },
    {
      id: "church",
      name: "Church Wedding",
      date: "2027-02-20",
      displayDate: "Saturday, February 20, 2027",
      time: "11:00 AM",
      venue: "SELIAT HALL",
      address: "Elder Olagbenjo Street, Lagelu, Ganiyu Bello Street, Felele Road, Ibadan",
      dressCode: "White & Green (Formal Suits & Gowns)"
    },
    {
      id: "reception",
      name: "Wedding Reception",
      date: "2027-02-20",
      displayDate: "Saturday, February 20, 2027",
      time: "Follows Immediately After Church Wedding",
      venue: "SELIAT HALL (Seated by Allocated Pass)",
      address: "Elder Olagbenjo Street, Lagelu, Ganiyu Bello Street, Felele Road, Ibadan",
      dressCode: "White & Green (Reception Elegance)"
    }
  ],

  // Links
  registryLink: "/registry",
};
