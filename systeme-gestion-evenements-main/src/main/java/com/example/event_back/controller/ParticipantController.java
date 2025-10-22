package com.example.event_back.controller;

import com.example.event_back.models.Evenement;
import com.example.event_back.models.Participant;
import com.example.event_back.models.User;
import com.example.event_back.repository.EvenementRepository;
import com.example.event_back.repository.participantRepository;
import com.example.event_back.services.EmailService;
import com.example.event_back.services.EvenementService;
import com.example.event_back.services.ParticipantService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/participants")
public class ParticipantController {

    @Autowired
    private ParticipantService participantService;


    @Autowired
    private EmailService emailService;

    @Autowired
    private EvenementService evenementService;


    @Autowired
    private participantRepository participantRepository;

    @Autowired
    private EvenementRepository evenementRepository;


    @PutMapping("/{id}/statut")
    public ResponseEntity<User> updateUserStatus(@PathVariable String id, @RequestBody Map<String, String> body) {
        String statut = body.get("statut");
        String eventId = body.get("eventId");

        User updatedUser = participantService.updateParticipantStatus(id, statut);

        if ("Acceptée".equalsIgnoreCase(statut) && updatedUser instanceof Participant) {
            Participant participant = (Participant) updatedUser;

            // 1. Envoyer l'email de confirmation
            String subject = "Confirmation d'acceptation à l'événement";
            String text = "Bonjour " + participant.getPrenom() + ",\n\n"
                    + "Votre inscription à l'événement a été acceptée !\n\n"
                    + "Cordialement,\nL'équipe des organisateurs";
            emailService.sendSimpleMessage(participant.getEmail(), subject, text);

            Optional<Evenement> optionalEvenement = evenementService.findById(eventId);
            if (optionalEvenement.isPresent()) {
                Evenement evenement = optionalEvenement.get();


                if (!evenement.getParticipants().contains(participant)) {
                    evenement.getParticipants().add(participant);
                    evenementService.save(evenement); // méthode save dans le service
                }

                if (!participant.getEvenementsInscrits().contains(eventId)) {
                    participant.getEvenementsInscrits().add(eventId);
                }
                participant.getDemandesEnAttente().remove(eventId); // si présent
                participantService.save(participant);
            } else {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(null); // ou message personnalisé
            }
        }

        return ResponseEntity.ok(updatedUser);
    }


    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable String id) {

        Participant participant = participantRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Participant non trouvé"));


        participantRepository.delete(participant);

        for (String eventId : participant.getEvenementsInscrits()) {
            Evenement evenement = evenementRepository.findById(eventId)
                    .orElseThrow(() -> new RuntimeException("Événement non trouvé"));


            if (evenement.getParticipants() != null) {
                evenement.getParticipants().removeIf(p -> p != null && p.getId().equals(id));  // Vérifier p != null avant d'appeler getId()
            }


            evenementRepository.save(evenement);
        }

        for (String eventId : participant.getDemandesEnAttente()) {
            Evenement evenement = evenementRepository.findById(eventId)
                    .orElseThrow(() -> new RuntimeException("Événement non trouvé"));

            evenementRepository.save(evenement);
        }

        return ResponseEntity.ok(Map.of("message", "Participant supprimé et retiré de tous les événements"));
    }
}
