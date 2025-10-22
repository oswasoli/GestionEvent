package com.example.event_back.services;

import com.example.event_back.models.Affectation;
import com.example.event_back.models.Evenement;
import com.example.event_back.repository.AffectationRepository;
import com.example.event_back.repository.EvenementRepository;
import com.example.event_back.repository.PersonnelRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AffectationService {
    @Autowired
    private PersonnelRepository personnelRepository;

    @Autowired
    private EvenementRepository evenementRepository;
    @Autowired
    private AffectationRepository affectationRepository;

 /*   public Affectation creerAffectation(String evenementId, String personnelId, String role) {
        Evenement evenement = evenementRepository.findById(evenementId)
                .orElseThrow(() -> new RuntimeException("Evenement non trouvé"));

        Personnel personnel = personnelRepository.findById(personnelId)
                .orElseThrow(() -> new RuntimeException("Personnel non trouvé"));

        Affectation affectation = new Affectation();
        affectation.setEvenement(evenement);
        affectation.setPersonnel(personnel);
        affectation.setRole(role);

        return affectationRepository.save(affectation);
    }






    // Méthode pour affecter un personnel à un événement


    // Méthode pour récupérer les affectations par événement
    public List<Affectation> getAffectationsByEvenement(String evenementId) {
        return affectationRepository.findByEvenementId(evenementId);
    }

    // Méthode pour récupérer les affectations par personnel
    public List<Affectation> getAffectationsByPersonnel(String personnelId) {
        return affectationRepository.findByPersonnelId(personnelId);
    }
*/
    // Méthode pour supprimer une affectation
    public void supprimerAffectation(String affectationId) {
        affectationRepository.deleteById(affectationId);
    }

}