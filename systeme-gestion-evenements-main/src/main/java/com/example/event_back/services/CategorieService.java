package com.example.event_back.services;

import com.example.event_back.models.Categorie;
import com.example.event_back.repository.CategorieRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;
import java.util.Optional;

@Service
public class CategorieService {
    @Autowired
    private CategorieRepository categorieRepository;


    public Categorie createCategorie(Categorie categorie) {
        return categorieRepository.save(categorie);
    }

    public List<Categorie> getAllCategories() {
        return categorieRepository.findAll();
    }

    public Optional<Categorie> getCategorieById(String id) {
        return categorieRepository.findById(id);
    }
    // Méthode pour mettre à jour une catégorie
    public Categorie updateCategorie(String id, Categorie categorie) {
        // Vérifier si la catégorie existe avant de la mettre à jour
        if (categorieRepository.existsById(id)) {
            categorie.setId(id);
            return categorieRepository.save(categorie);
        } else {
            throw new RuntimeException("Catégorie non trouvée");
        }
    }


    public void deleteCategorie(String id) {
        if (categorieRepository.existsById(id)) {
            categorieRepository.deleteById(id);
        } else {
            throw new RuntimeException("Catégorie non trouvée");
        }
    }
}
