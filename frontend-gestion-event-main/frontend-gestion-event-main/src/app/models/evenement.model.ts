export interface Evenement {
affectations: any;
    
    id?: string;  // Utilisez `string` si l'ID est une chaîne (par exemple, un UUID)
    titre: string;
  lieu: string;
  date: string;
  description: string;
  nombreParticipantsMax: number;
  typeInscription?: string;
  imageUrl?: string;
  categorie?: {
    id: string;
    nom?: string;
  };
  besoins: {
affectations: any;
    rolePersonnelle: string;
    nombre: number;
  }[];
  prix?: number; 
 placesRestantes ?: number;

}