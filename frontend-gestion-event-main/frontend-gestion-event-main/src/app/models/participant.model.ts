export interface Participant {
  id: string; // si ton backend renvoie "id"
    _id: string;
    nom: string;
    prenom: string;
    email: string;
    telephone: string;
    role: string;
    evenementsInscrits: string[];
    statut?: string;
  }
  