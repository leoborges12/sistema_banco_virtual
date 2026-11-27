export interface HealthUnitLocation {
  latitude: number;
  longitude: number;
}

export interface HealthUnit {
  id: string;
  slug: string;
  name: string;
  detailsAvailable: boolean;
  address: string | null;
  contact: string | null;
  serviceDays: string | null;
  openingHours: string | null;
  medications: string[];
  services: string[];
  exams: string[];
  location: HealthUnitLocation | null;
}

// Os identificadores são provisórios. Os dados oficiais serão incluídos somente
// após validação da Secretaria Municipal de Saúde.
export const healthUnits: HealthUnit[] = Array.from({ length: 10 }, (_, index) => {
  const number = index + 1;

  return {
    id: `usf-${number}`,
    slug: `usf-${number}`,
    name: `USF ${number}`,
    detailsAvailable: number === 1,
    address: null,
    contact: null,
    serviceDays: null,
    openingHours: null,
    medications: [],
    services: [],
    exams: [],
    location: null,
  };
});

export function findHealthUnitBySlug(slug: string) {
  return healthUnits.find((unit) => unit.slug === slug);
}
