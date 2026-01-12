export interface Staff {
  id: string;
  name: string;
  role: string;
  division: string;
}

export const divisions = [
  "Founder & Core Leadership",
  "Secretary Division",
  "General Treasurer",
  "Branch 1",
  "Branch 2",
  "Public Relations Division",
  "Media Creative Division",
  "General Support Division",
] as const;

export type Division = (typeof divisions)[number];

export const staffList: Staff[] = [
  // Founder & Core Leadership
  { id: "1", name: "Rafli Yusuf Aldani", role: "Founder / Formulator", division: "Founder & Core Leadership" },
  { id: "2", name: "Restu Setya Rinakit", role: "President", division: "Founder & Core Leadership" },
  { id: "3", name: "Destya Cahya Freeyola Harahap", role: "Vice President", division: "Founder & Core Leadership" },

  // Secretary Division
  { id: "4", name: "Chairunnisa", role: "Head of Secretary", division: "Secretary Division" },
  { id: "5", name: "Hadil Putri Ramadani", role: "Staff", division: "Secretary Division" },
  { id: "6", name: "Shopia Azzahra Lubis", role: "Staff", division: "Secretary Division" },

  // General Treasurer
  { id: "7", name: "Tiara Fazri Lestari", role: "Treasurer", division: "General Treasurer" },

  // Branch 1
  { id: "8", name: "Arjuna Hamdani Anugrah", role: "Branch 1 Chair", division: "Branch 1" },
  { id: "9", name: "Maysinta Dwi Nuryati", role: "Vice Chair 1", division: "Branch 1" },
  { id: "10", name: "Salsyakila Chirani Tara", role: "Vice Chair 2", division: "Branch 1" },

  // Branch 2
  { id: "11", name: "Rangga Muhammad Arrizqi", role: "Branch 2 Chair", division: "Branch 2" },
  { id: "12", name: "Muhammad Ravi", role: "Vice Chair 1", division: "Branch 2" },
  { id: "13", name: "Arya Bima Prasetyo", role: "Vice Chair 2", division: "Branch 2" },

  // Public Relations Division
  { id: "14", name: "Attiza Tiara Kusumayuda", role: "Head of Public Relations", division: "Public Relations Division" },
  { id: "15", name: "Moza Aristanda Kayla", role: "External Staff", division: "Public Relations Division" },
  { id: "16", name: "Fransisco Sarva Dewa Nugrahaka", role: "Internal Staff", division: "Public Relations Division" },
  { id: "17", name: "Cahaya Mentari", role: "Internal Staff", division: "Public Relations Division" },

  // Media Creative Division
  { id: "18", name: "Kamilatul Asfiya", role: "Head of Media", division: "Media Creative Division" },
  { id: "19", name: "Yolanda Sinaga", role: "Staff", division: "Media Creative Division" },
  { id: "20", name: "Shilva Aulia Putri Sitorus", role: "Staff", division: "Media Creative Division" },
  { id: "21", name: "Aura Fardeysa Putria Ali", role: "Staff", division: "Media Creative Division" },

  // General Support Division
  { id: "22", name: "Alim Wildan Khaedir", role: "General Support", division: "General Support Division" },
  { id: "23", name: "Asni Nur Aqlimah", role: "General Support", division: "General Support Division" },
  { id: "24", name: "Anindya Ataya Ramadhani.S", role: "General Support", division: "General Support Division" },
  { id: "25", name: "Alfiyyah", role: "General Support", division: "General Support Division" },
  { id: "26", name: "Fikrani Alawiyyah", role: "General Support", division: "General Support Division" },
  { id: "27", name: "Monica Sthepane Vanaya", role: "General Support", division: "General Support Division" },
  { id: "28", name: "Nayla Putri Andiska", role: "General Support", division: "General Support Division" },
];

export interface Rating {
  id: string;
  staffId: string;
  staffName: string;
  division: string;
  rating: number;
  comment: string;
  timestamp: string;
}
