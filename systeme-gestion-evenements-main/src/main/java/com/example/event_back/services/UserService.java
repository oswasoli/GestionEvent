package com.example.event_back.services;


import com.example.event_back.models.Participant;
import com.example.event_back.models.User;
import com.example.event_back.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;


@Service
    public class UserService {

        @Autowired
        private UserRepository userRepository;

        public User addUser(User user) {
            return userRepository.save(user);
        }


        public List<User> getAllUsers() {
            return userRepository.findAll();
        }

        public List<User> getUsersByRole(String role) {
            return userRepository.findByRole(role);
        }

    public Optional<User> getUserByEmail(String email) {
        return userRepository.findByEmail(email);
    }

        public void deleteUser(String id) {
            userRepository.deleteById(id);
        }

        public User updateUser(String id, User updatedUser) {
            return userRepository.findById(id).map(user -> {
                user.setNom(updatedUser.getNom());
                user.setPrenom(updatedUser.getPrenom());
                user.setEmail(updatedUser.getEmail());
                user.setMotDePasse(updatedUser.getMotDePasse());
                user.setRole(updatedUser.getRole());
                // Modifier le numéro de téléphone si les deux sont des Participants
                if (user instanceof Participant && updatedUser instanceof Participant) {
                    ((Participant) user).setTelephone(((Participant) updatedUser).getTelephone());
                }
                return userRepository.save(user);
            }).orElse(null);
        }


    public User getUserById(String id) {
        return userRepository.findById(id).orElse(null);
    }

}

