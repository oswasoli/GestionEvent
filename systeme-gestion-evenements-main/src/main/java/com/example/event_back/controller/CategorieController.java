package com.example.event_back.controller;

import com.example.event_back.models.Categorie;
import com.example.event_back.models.Evenement;
import com.example.event_back.models.Participant;
import com.example.event_back.repository.CategorieRepository;
import com.example.event_back.repository.EvenementRepository;
import com.example.event_back.repository.UserRepository;
import com.example.event_back.repository.participantRepository;
import com.example.event_back.services.CategorieService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
@RestController
@RequestMapping("/api/categories")
public class CategorieController {
    @Autowired
    private CategorieService categorieService;
    @Autowired
    private CategorieRepository categoryRepository;
    @Autowired
    private EvenementRepository evenementRepository;
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;
    @Autowired
    private participantRepository participantRepository;



    @PostMapping
    public Categorie create(@RequestBody Categorie categorie) {
        return categorieService.createCategorie(categorie);
    }

    @GetMapping
    public List<Categorie> getAll() {
        return categorieService.getAllCategories();
    }


    @PutMapping("/{id}")
    public ResponseEntity<Categorie> updateCategorie(@PathVariable String id, @RequestBody Categorie categorie) {
        try {
            Categorie updatedCategorie = categorieService.updateCategorie(id, categorie);
            return ResponseEntity.ok(updatedCategorie);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }


    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCategorie(@PathVariable String id) {
        try {
            categorieService.deleteCategorie(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }


}
