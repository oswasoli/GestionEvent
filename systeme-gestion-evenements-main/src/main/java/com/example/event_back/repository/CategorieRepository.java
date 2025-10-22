package com.example.event_back.repository;

import com.example.event_back.models.Categorie;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface CategorieRepository extends MongoRepository<Categorie, String> {
    void deleteById(String id);
}
