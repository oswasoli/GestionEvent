package com.example.event_back.repository;

import com.example.event_back.models.User;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends MongoRepository<User, String> {
    List<User> findByRole(String role);

    Optional<User> findByEmail(String email);


}
