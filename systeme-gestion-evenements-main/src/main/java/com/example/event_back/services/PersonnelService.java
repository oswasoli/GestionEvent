package com.example.event_back.services;

import com.example.event_back.models.Affectation;
import com.example.event_back.models.Personnel;
import com.example.event_back.repository.AffectationRepository;
import com.example.event_back.repository.PersonnelRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;


@Service
public class PersonnelService {
    @Autowired
    private AffectationRepository affectationRepository;

    @Autowired
    private PersonnelRepository personnelRepository;


   public List<Affectation> getAffectationsByPersonnel(String personnelId) {
        // Récupère toutes les affectations associées au personnel
        return affectationRepository.findByPersonnel_Id(personnelId);
    }


    public List<String> getDisponibilites(String personnelId) {
        return personnelRepository.findById(personnelId)
                .map(Personnel::getDisponibilites)
                .orElse(Collections.emptyList());
    }

    public List<String> getCompetences(String personnelId) {
        return personnelRepository.findById(personnelId)
                .map(Personnel::getCompetences)
                .orElse(Collections.emptyList());
    }
}
