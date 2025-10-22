package com.example.event_back.repository;

import com.example.event_back.models.Evenement;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface EvenementRepository extends MongoRepository<Evenement, String> {
}
