package com.example.event_back.services;

import com.example.event_back.models.Affectation;
import com.example.event_back.models.BesoinRole;
import com.example.event_back.models.Categorie;
import com.example.event_back.models.Evenement;
import com.example.event_back.repository.AffectationRepository;
import com.example.event_back.repository.CategorieRepository;
import com.example.event_back.repository.EvenementRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class EvenementService {
    @Autowired
    private EvenementRepository evenementRepository;


    @Autowired
    private AffectationService affectationService;
    @Autowired
    private AffectationRepository affectationRepository;
    @Autowired
    private CategorieRepository categorieRepository;


    public Evenement createEvenement(Evenement evenement) {
        return evenementRepository.save(evenement);
    }

    public List<Evenement> getAllEvenements() {
        return evenementRepository.findAll();
    }

    public Optional<Evenement> getEvenementById(String id) {
        return evenementRepository.findById(id);
    }


    public Evenement updateEvenement(String id, Map<String, Object> updates) {
        Evenement evenement = evenementRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Événement non trouvé"));

        try {
            updates.forEach((key, value) -> {
                switch (key) {
                    case "titre" -> evenement.setTitre((String) value);
                    case "lieu" -> evenement.setLieu((String) value);
                    case "date" -> evenement.setDate((String) value);
                    case "description" -> evenement.setDescription((String) value);
                    case "typeInscription" -> evenement.setTypeInscription((String) value);
                    case "nombreParticipantsMax" -> {
                        if (value instanceof Integer) {
                            evenement.setNombreParticipantsMax((Integer) value);
                        } else if (value instanceof String) {
                            evenement.setNombreParticipantsMax(Integer.parseInt((String) value));
                        }
                    }
                    case "categorie" -> {
                        if (value instanceof String) {
                            Optional<Categorie> categorie = categorieRepository.findById((String) value);
                            categorie.ifPresent(evenement::setCategorie);
                        }
                    }
                    case "imageUrl" -> evenement.setImageUrl((String) value);
                    case "prix" -> {
                        if (value instanceof Float) {
                            evenement.setPrix((Float) value);
                        } else if (value instanceof Double) {
                            evenement.setPrix(((Double) value).floatValue());
                        } else if (value instanceof String) {
                            evenement.setPrix(Float.parseFloat((String) value));
                        }
                    }

                    case "besoins" -> {
                        if (value instanceof List<?> liste) {
                            List<BesoinRole> besoins = new ArrayList<>();
                            for (Object obj : liste) {
                                if (obj instanceof Map<?, ?> map) {
                                    String rolePersonnelle = (String) map.get("rolePersonnelle");
                                    int nombre = ((Number) map.get("nombre")).intValue();
                                    besoins.add(new BesoinRole(rolePersonnelle, nombre));
                                }
                            }
                            evenement.setBesoins(besoins);
                        }
                    }
                    default -> throw new IllegalArgumentException("Champ non reconnu: " + key);
                }
            });
        } catch (ClassCastException e) {
            throw new IllegalArgumentException("Type de donnée invalide", e);
        }

        return evenementRepository.save(evenement);
    }

    public void deleteEvenement(String id) {
        evenementRepository.deleteById(id);
    }


    public Optional<Evenement> findById(String id) {
        return evenementRepository.findById(id);
    }

    public Evenement save(Evenement evenement) {
        return evenementRepository.save(evenement);
    }


}


