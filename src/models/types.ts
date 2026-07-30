export interface PackingItem {
  id: string;
  title: string;
  checked: boolean;
  level: number;
  dayNumbers: number[];
  image?: string;
}

export interface Trip {
  id: string;
  title: string;
  destination: string;
  description?: string;
  dayDescriptions?: Record<string, string>;
  startDate: string;
  endDate: string;
  days: number;
  items: PackingItem[];
  createdAt: string;
  updatedAt: string;
}

export interface SavedItemTemplate {
  id: string;
  title: string;
  items: PackingItem[];
  useCount: number;
  updatedAt: string;
}
