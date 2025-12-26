export interface Session {
  id: string;
  formationId: string; // Référence à la formation
  formateurIds: string[]; // 1 ou 2 formateurs
  dateDebut: string;
  dateFin: string;
  description: string;
  candidatsInscrits: InscriptionCandidat[];
  maxInscrits: number; // Toujours 15
}

export interface InscriptionCandidat {
  nom: string;
  prenom: string;
  email: string;
  dateInscription: string;
}
