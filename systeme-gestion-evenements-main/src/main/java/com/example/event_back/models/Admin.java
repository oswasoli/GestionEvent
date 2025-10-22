package com.example.event_back.models;

import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "users")
public class Admin extends User {

        public Admin() {
            super();
        }

        public Admin(String id, String nom, String prenom, String email, String motDePasse, String role) {
            super(id, nom, prenom, email, motDePasse, role);

        }




    }

