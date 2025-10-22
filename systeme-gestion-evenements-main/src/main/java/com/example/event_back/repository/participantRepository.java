package com.example.event_back.repository;

import com.example.event_back.models.Categorie;
import com.example.event_back.models.Participant;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Optional;

public interface participantRepository extends MongoRepository<Participant, String> {
    Optional<Participant> findByEmail(String email);
}
