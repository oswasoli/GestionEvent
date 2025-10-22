package com.example.event_back.repository;

import com.example.event_back.models.Personnel;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface PersonnelRepository extends MongoRepository<Personnel, String> {
    List<Personnel> findByCompetencesContainingAndDisponibilitesContaining(String competence, String dateDisponibilite);}
