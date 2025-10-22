package com.example.event_back.models;


import com.fasterxml.jackson.annotation.JsonSubTypes;
import com.fasterxml.jackson.annotation.JsonTypeInfo;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;


@JsonTypeInfo(
        use = JsonTypeInfo.Id.NAME,
        property = "role",
        visible = true
)
@JsonSubTypes({
        @JsonSubTypes.Type(value = Personnel.class, name = "personnel"),
        @JsonSubTypes.Type(value = Participant.class, name = "participant"),
        @JsonSubTypes.Type(value = Admin.class, name = "admin")
})
@Document(collection = "users")

    public class User {

        @Id
        private String id;
        private String nom;
        private String prenom;
        private String email;
        private String motDePasse;
        private String role;

        public User() {
        }

        public User(String id, String nom, String prenom, String email, String motDePasse, String role) {
            this.id = id;
            this.nom = nom;
            this.prenom = prenom;
            this.email = email;
            this.motDePasse = motDePasse;
            this.role = role;
        }

        // Getters
        public String getId() {
            return id;
        }

        public String getNom() {
            return nom;
        }

        public String getPrenom() {
            return prenom;
        }

        public String getEmail() {
            return email;
        }

        public String getMotDePasse() {
            return motDePasse;
        }

        public String getRole() {
            return role;
        }


        // Setters
        public void setId(String id) {
            this.id = id;
        }

        public void setNom(String nom) {
            this.nom = nom;
        }

        public void setPrenom(String prenom) {
            this.prenom = prenom;
        }

        public void setEmail(String email) {
            this.email = email;
        }

        public void setMotDePasse(String motDePasse) {
            this.motDePasse = motDePasse;
        }

        public void setRole(String role) {
            this.role = role;
        }
    }

