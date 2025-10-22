package com.example.event_back.repository;

import com.example.event_back.models.Affectation;
import com.example.event_back.models.Personnel;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface AffectationRepository extends MongoRepository<Affectation, String> {
    List<Affectation> findByEvenementId(String evenementId);
    List<Affectation> findByPersonnel_Id(String personnelId);


}
