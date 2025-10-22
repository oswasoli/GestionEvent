package com.example.event_back.models;

import lombok.Data;
import org.bson.types.ObjectId;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.DBRef;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.ArrayList;
import java.util.List;

@Data
@Document(collection = "evenements")
public class Evenement {
    @Id
    private String id;
    private String titre;
    private String lieu;
    private String date;
    private String typeInscription;
    private String description;
    private Integer nombreParticipantsMax;
    private String imageUrl;
    private float prix;
    @DBRef
    private Categorie categorie;
    private List<BesoinRole> besoins = new ArrayList<>();
    @DBRef
    private List<Participant> participants = new ArrayList<>();
    private int placesRestantes;;
    /*@DBRef(lazy = true)
    private List<Affectation> affectations;*/
    public Evenement(String id, String titre, String lieu, String date, String description) {
        this.id = id;
        this.titre = titre;
        this.lieu = lieu;
        this.date = date;
        this.description = description;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getTitre() {
        return titre;
    }

    public void setTitre(String titre) {
        this.titre = titre;
    }

    public String getLieu() {
        return lieu;
    }

    public void setLieu(String lieu) {
        this.lieu = lieu;
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public void setNbParticipant(String value) {
    }

    public void setCategories(String value) {
    }

    public void setStaff(String value) {

    }
}
