package com.example.event_back.models;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.DBRef;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "affectations")
@Data

public class Affectation {
    @Id
    private String id;

    @DBRef
    private Evenement evenement;

    @DBRef
    private Personnel personnel;

    private String role;

}
