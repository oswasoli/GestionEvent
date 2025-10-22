import { Evenement } from "./evenement.model";
import { Personnel } from "./personnel";

export interface Affectation {
    id?: string;  
    titre:string;
    evenement: Evenement;
    personnel: Personnel;  
    role: string;   
}

