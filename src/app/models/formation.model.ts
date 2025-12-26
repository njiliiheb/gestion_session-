export enum NiveauFormation {
  DEBUTANT = 'débutant',
  INTERMEDIAIRE = 'intermédiaire',
  AVANCE = 'avancé'
}

export interface Formation {
  id: string;
  titre: string;
  description: string;
  chargeHoraire: number;
  programmePdf: string; // URL simulée
  niveau: NiveauFormation;
  categories: string[];
  motsCles: string[];
}
