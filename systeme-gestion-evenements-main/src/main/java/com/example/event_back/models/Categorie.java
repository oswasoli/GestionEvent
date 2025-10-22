package com.example.event_back.models;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "categories")
@Data
public class Categorie {
    @Id
    private String id;

    private String nom;
}
