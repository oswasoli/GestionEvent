package com.example.event_back.controller;


import com.example.event_back.models.Affectation;
import com.example.event_back.models.Evenement;
import com.example.event_back.models.Participant;
import com.example.event_back.repository.AffectationRepository;
import com.example.event_back.repository.EvenementRepository;
import com.example.event_back.repository.participantRepository;
import com.example.event_back.services.AffectationService;
import com.example.event_back.services.EvenementService;
import dto.EvenementWithAffectations;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/evenements")
public class EvenementController {
@Autowired
    private EvenementService evenementService;

    @Autowired
    private AffectationService affectationService;
    @Autowired
    private EvenementRepository evenementRepository;
    @Autowired
    private AffectationRepository affectationRepository;
    @Autowired
    private participantRepository participantRepository;

    @PostMapping
    public ResponseEntity<Evenement> createEvenement(@RequestBody Evenement evenement) {
        // Génère un ID unique si non fourni
        if (evenement.getId() == null || evenement.getId().isEmpty()) {
            evenement.setId(UUID.randomUUID().toString());
        }

        Evenement saved = evenementRepository.save(evenement);
        return ResponseEntity.ok(saved);
    }
    @GetMapping
    public List<Evenement> getAll() {
        return evenementService.getAllEvenements();
    }

    @GetMapping("/{id}")
    public Optional<Evenement> getById(@PathVariable String id) {
        return evenementService.getEvenementById(id);
    }

    @PatchMapping("/{id}")
    public ResponseEntity<?> patchEvenement(
            @PathVariable String id,
            @RequestBody Map<String, Object> updates
    ) {
        try {
            Evenement updated = evenementService.updateEvenement(id, updates);
            return ResponseEntity.ok(updated);
        } catch (RuntimeException e) {

            if (e instanceof IllegalArgumentException) {
                return ResponseEntity.badRequest()
                        .body(Collections.singletonMap("message", e.getMessage()));
            }
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Collections.singletonMap("message", e.getMessage()));
        }
    }


    @DeleteMapping("/{id}")
    public void delete(@PathVariable String id) {
        evenementService.deleteEvenement(id);
    }
    @GetMapping("/{id}/details-complets")
    public ResponseEntity<EvenementWithAffectations> getEvenementWithAffectations(@PathVariable String id) {
        Optional<Evenement> optionalEvenement = evenementService.getEvenementById(id);
        if (optionalEvenement.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        List<Affectation> affectations = affectationRepository.findByEvenementId(id);

        EvenementWithAffectations evenementWithAffectations = new EvenementWithAffectations(optionalEvenement.get(), affectations);

        return ResponseEntity.ok(evenementWithAffectations);
    }







  @PostMapping("/{eventId}/inscrire")
    public ResponseEntity<?> inscrireParticipant(
            @PathVariable String eventId,
            @RequestBody Participant participantRequest) {

        Evenement evenement = evenementRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Événement non trouvé"));

        if (evenement.getId() == null || evenement.getId().isEmpty()) {
            evenement.setId(UUID.randomUUID().toString());
        }

        if (evenement.getPlacesRestantes() == 0) {
            evenement.setPlacesRestantes(evenement.getNombreParticipantsMax());
        }

        Participant participant = participantRepository.findByEmail(participantRequest.getEmail())
                .orElseGet(() -> {
                    Participant p = new Participant();
                    p.setNom(participantRequest.getNom());
                    p.setPrenom(participantRequest.getPrenom());
                    p.setEmail(participantRequest.getEmail());
                    p.setTelephone(participantRequest.getTelephone());
                    p.setRole("PARTICIPANT");
                    return participantRepository.save(p);
                });

        if (participant.getEvenementsInscrits().contains(eventId)) {
            return ResponseEntity.badRequest().body("Déjà inscrit à cet événement");
        }

        participant.getEvenementsInscrits().add(eventId);
        evenement.getParticipants().add(participant);
        evenement.setPlacesRestantes(evenement.getPlacesRestantes() - 1);


        participantRepository.save(participant);
        evenementRepository.save(evenement);

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Inscription réussie");
        response.put("placesRestantes", evenement.getPlacesRestantes());

        return ResponseEntity.ok(response);
    }

}

