package com.example.event_back.services;

import com.example.event_back.models.Participant;
import com.example.event_back.models.User;
import com.example.event_back.repository.participantRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class ParticipantService {
    @Autowired
    private participantRepository participantRepository;

    public Participant updateParticipantStatus(String id, String statut) {
        Optional<Participant> optionalParticipant = participantRepository.findById(id);
        if (optionalParticipant.isEmpty()) {
            throw new RuntimeException("Utilisateur introuvable avec l'ID : " + id);
        }

        Participant participant = optionalParticipant.get();

        if (!"PARTICIPANT".equals(participant.getRole())) {
            throw new RuntimeException("L'utilisateur n'est pas un participant.");
        }

        participant.setStatut(statut);
        return participantRepository.save(participant);
    }

    public Participant save(Participant participant) {
        return participantRepository.save(participant);
    }

}

