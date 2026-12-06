export type CarId = "camry" | "staria" | "hiace" | "gmc" | "coaster";

export const CARS: { id: CarId; name: string; model: string; seats: number }[] = [
  { id: "camry", name: "Car", model: "Camry (New Model)", seats: 3 },
  { id: "staria", name: "Staria", model: "New Model", seats: 7 },
  { id: "hiace", name: "Hi-Ace", model: "New Model", seats: 11 },
  { id: "gmc", name: "GMC", model: "New Model", seats: 7 },
  { id: "coaster", name: "Coaster", model: "New Model", seats: 18 },
];

// Fixed fares in Saudi Riyal (SR). Valid from 15 Oct 2026 till next update.
export const ROUTES: { id: string; label: string; fares: Record<CarId, number> }[] = [
  { id: "jed-makkah", label: "Jeddah Airport to Makkah", fares: { camry: 205, staria: 220, hiace: 300, gmc: 420, coaster: 470 } },
  { id: "makkah-madina", label: "Makkah to Madina", fares: { camry: 330, staria: 420, hiace: 520, gmc: 920, coaster: 870 } },
  { id: "madina-makkah", label: "Madina to Makkah", fares: { camry: 330, staria: 420, hiace: 520, gmc: 920, coaster: 870 } },
  { id: "madina-ziyarat", label: "Madina Ziyarat", fares: { camry: 140, staria: 220, hiace: 270, gmc: 370, coaster: 420 } },
  { id: "makkah-ziyarat", label: "Makkah Ziyarat", fares: { camry: 140, staria: 220, hiace: 270, gmc: 420, coaster: 420 } },
  { id: "makkah-jed", label: "Makkah to Jeddah Airport", fares: { camry: 130, staria: 190, hiace: 240, gmc: 320, coaster: 420 } },
  { id: "madina-apt-hotel", label: "Madina Airport to Madina Hotel", fares: { camry: 170, staria: 210, hiace: 260, gmc: 370, coaster: 370 } },
  { id: "madina-hotel-apt", label: "Madina Hotel to Madina Airport", fares: { camry: 110, staria: 140, hiace: 190, gmc: 270, coaster: 270 } },
];

export const PARKING_NOTE = "Hajj Terminal parking: extra 90 SR";

export const BANK_DETAILS = [
  { label: "Account Name", value: "RNA TRADERS COMPANY" },
  { label: "Branch", value: "AL MANAKHAH - 10500" },
  { label: "Customer Number", value: "37824249" },
  { label: "Account Number", value: "10500-001-0006080947574" },
  { label: "IBAN", value: "SA95 8000 0105 6080 1094 7574" },
];
