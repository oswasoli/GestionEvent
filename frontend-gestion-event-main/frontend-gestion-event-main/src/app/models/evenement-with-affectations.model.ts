import { Affectation } from "./affectation.model";
import { Evenement } from "./evenement.model";

export interface EvenementWithAffectations {
    evenement: Evenement;
    affectations: Affectation[];
}

