package com.example.event_back.models;


import lombok.Data;
import lombok.EqualsAndHashCode;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.util.List;

@EqualsAndHashCode(callSuper = true)
@Document(collection = "users")
@Data
    public class Personnel extends User {
    private List<String> competences;
    private List<String> disponibilites;
    private String roleEvent;
    private  String ImageUrl;
}
