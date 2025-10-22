package com.example.event_back.controller;

import com.example.event_back.models.Affectation;
import com.example.event_back.models.Personnel;
import com.example.event_back.repository.PersonnelRepository;
import com.example.event_back.services.PersonnelService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/personnel")
public class PersonnelController {
    @Autowired
    private PersonnelRepository personnelRepository;
    @Autowired
    private PersonnelService personnelService;

    @GetMapping("/disponibles")
    public ResponseEntity<List<Personnel>> getPersonnelsDisponibles(
            @RequestParam String competence,
            @RequestParam String dateDisponibilite) {

        try {
            List<Personnel> result = personnelRepository
                    .findByCompetencesContainingAndDisponibilitesContaining(competence, dateDisponibilite);

            if (result.isEmpty()) {
                return ResponseEntity.noContent().build();
            }
            return ResponseEntity.ok(result);

        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }


    @GetMapping("/{personnelId}/affectations")
    public ResponseEntity<List<Affectation>> getAffectationsByPersonnel(@PathVariable String personnelId) {
       List<Affectation> affectations = personnelService.getAffectationsByPersonnel(personnelId);
       if (affectations.isEmpty()) {
           return ResponseEntity.notFound().build(); // Retourne 404 si aucune affectation trouvée
       }
       return ResponseEntity.ok(affectations);
   }


    @PostMapping("/{personnelId}/disponibilites")
    public ResponseEntity<?> addDisponibilites(
            @PathVariable String personnelId,
            @RequestBody List<String> nouvellesDisponibilites) {

        Optional<Personnel> optionalPersonnel = personnelRepository.findById(personnelId);
        if (optionalPersonnel.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Personnel non trouvé");
        }

        Personnel personnel = optionalPersonnel.get();
        List<String> disponibilitesExistantes = personnel.getDisponibilites();

        if (disponibilitesExistantes == null) {
            disponibilitesExistantes = new ArrayList<>();
        }


        for (String dispo : nouvellesDisponibilites) {
            if (!disponibilitesExistantes.contains(dispo)) {
                disponibilitesExistantes.add(dispo);
            }
        }

        personnel.setDisponibilites(disponibilitesExistantes);
        personnelRepository.save(personnel);


        return ResponseEntity.ok(Map.of("message", "Disponibilités ajoutées avec succès !"));

    }

    @PostMapping("/{personnelId}/competences")
    public ResponseEntity<?> addCompetences(
            @PathVariable String personnelId,
            @RequestBody List<String> nouvellesCompetences) {

        Optional<Personnel> optionalPersonnel = personnelRepository.findById(personnelId);
        if (optionalPersonnel.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Personnel non trouvé"));
        }

        Personnel personnel = optionalPersonnel.get();
        List<String> competencesExistantes = personnel.getCompetences();

        if (competencesExistantes == null) {
            competencesExistantes = new ArrayList<>();
        }

        for (String competence : nouvellesCompetences) {
            if (!competencesExistantes.contains(competence)) {
                competencesExistantes.add(competence);
            }
        }

        personnel.setCompetences(competencesExistantes);
        personnelRepository.save(personnel);

        return ResponseEntity.ok(Map.of("message", "Compétences ajoutées avec succès !"));
    }



    @PutMapping("/{personnelId}/disponibilites")
    public ResponseEntity<?> updateDisponibilites(
            @PathVariable String personnelId,
            @RequestBody List<String> nouvellesDisponibilites) {

        Optional<Personnel> optionalPersonnel = personnelRepository.findById(personnelId);
        if (!optionalPersonnel.isPresent()) {
            return ResponseEntity.notFound().build();
        }

        Personnel personnel = optionalPersonnel.get();
        personnel.setDisponibilites(nouvellesDisponibilites);
        personnelRepository.save(personnel);

        return ResponseEntity.ok().body("Disponibilités mises à jour avec succès !");
    }



    @GetMapping("/disponibilites")
    public ResponseEntity<List<String>> getDisponibilites(@RequestParam String personnelId) {
        // Logique pour récupérer les disponibilités depuis la base de données
        List<String> disponibilites = personnelService.getDisponibilites(personnelId);
        return ResponseEntity.ok(disponibilites);
    }


    @GetMapping("/competences")
    public ResponseEntity<List<String>> getCompetences(@RequestParam String personnelId) {

        List<String> competences = personnelService.getCompetences(personnelId);
        return ResponseEntity.ok(competences);
    }


}


