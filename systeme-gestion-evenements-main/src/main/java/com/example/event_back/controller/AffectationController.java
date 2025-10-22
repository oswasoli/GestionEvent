package com.example.event_back.controller;

import com.example.event_back.models.Affectation;
import com.example.event_back.models.Evenement;
import com.example.event_back.models.Personnel;
import com.example.event_back.repository.AffectationRepository;
import com.example.event_back.repository.EvenementRepository;
import com.example.event_back.repository.PersonnelRepository;
import dto.EvenementWithAffectations;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/affectations")
public class AffectationController {
    @Autowired
    private AffectationRepository affectationRepository;

    @Autowired
    private PersonnelRepository personnelRepository;

    @Autowired
    private EvenementRepository evenementRepository;

    @PostMapping
    public Affectation affecterPersonnel(@RequestParam String personnelId,
                                         @RequestParam String evenementId,
                                         @RequestParam String role) {
        Personnel personnel = personnelRepository.findById(personnelId)
                .orElseThrow(() -> new RuntimeException("Personnel non trouvé"));
        Evenement evenement = evenementRepository.findById(evenementId)
                .orElseThrow(() -> new RuntimeException("Événement non trouvé"));

        Affectation affectation = new Affectation();
        affectation.setPersonnel(personnel);
        affectation.setEvenement(evenement);
        affectation.setRole(role);

        return affectationRepository.save(affectation);
    }
    @GetMapping("/evenement/{evenementId}")
    public List<Affectation> getAffectationsByEvenement(@PathVariable String evenementId) {
        return affectationRepository.findByEvenementId(evenementId);
    }
    @DeleteMapping("/{affectationId}")
    public ResponseEntity<Void> supprimerAffectation(@PathVariable String affectationId) {
        if (!affectationRepository.existsById(affectationId)) {
            return ResponseEntity.notFound().build();
        }
        affectationRepository.deleteById(affectationId);
        return ResponseEntity.noContent().build();
    }
}
