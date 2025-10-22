package com.example.event_back.models;


import com.fasterxml.jackson.annotation.JsonTypeName;
import lombok.Data;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.ArrayList;
import java.util.List;
@Data
@Document(collection = "users")
@JsonTypeName("participant")
    public class Participant extends User {

        private String telephone;
    private List<String> evenementsInscrits = new ArrayList<>();
    private List<String> demandesEnAttente = new ArrayList<>();
    private String statut = "EN_ATTENTE";

    public Participant() {
            super();
        }

        public Participant(String id, String nom, String prenom, String email, String motDePasse, String role, String telephone) {
            super(id, nom, prenom, email, motDePasse, role);
            this.telephone= telephone;
        }

        public String getTelephone() {
            return telephone;
        }

        public void setTelephone(String telephone) {
            this.telephone = telephone;
        }
    public List<String> getEvenementsInscrits() {
        return evenementsInscrits;
    }

    public void setEvenementsInscrits(List<String> evenementsInscrits) {
        this.evenementsInscrits = evenementsInscrits;
    }
    }

