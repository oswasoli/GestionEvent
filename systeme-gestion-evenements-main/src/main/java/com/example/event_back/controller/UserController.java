package com.example.event_back.controller;

import com.example.event_back.models.Participant;
import com.example.event_back.models.Personnel;
import com.example.event_back.models.User;
import com.example.event_back.repository.UserRepository;
import com.example.event_back.services.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
    @RequestMapping("/api/users")

    public class UserController {

    @Autowired
    private UserService userService;
    @Autowired
    private PasswordEncoder encoder;

    @PostMapping("/add")
    public User addUser(@RequestBody User user) {
        return userService.addUser(user);
    }


    @GetMapping("/all")
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }

    @GetMapping("/role/{role}")
    public List<User> getUsersByRole(@PathVariable String role) {
        return userService.getUsersByRole(role);
    }

    @GetMapping("/byEmail/{email}")
    public ResponseEntity<User> getUserByEmail(@PathVariable String email) {
        return userService.getUserByEmail(email)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /*@PutMapping("/update/{id}")
    public ResponseEntity<User> updateUser(@PathVariable String id, @RequestBody Participant updatedUser) {
        User updated = userService.updateUser(id, updatedUser);
        return updated != null ? ResponseEntity.ok(updated) : ResponseEntity.notFound().build();
    }*/
    @DeleteMapping("/delete/{id}")
    public void deleteUser(@PathVariable String id) {
        userService.deleteUser(id);
    }


    @PutMapping("/update/{id}")
    public ResponseEntity<User> updateUser(@PathVariable String id, @RequestBody User updatedUser) {
        System.out.println("---- Début mise à jour utilisateur ----");
        System.out.println("ID reçu : " + id);
        System.out.println("Objet reçu : " + updatedUser);

        User userToUpdate = userService.getUserById(id);

        if (userToUpdate != null) {
            System.out.println("Utilisateur trouvé : " + userToUpdate.getEmail());

            // Mise à jour spécifique selon le type
            if (updatedUser instanceof Participant) {
                System.out.println("Type d'utilisateur : Participant");
                Participant participantUpdated = (Participant) updatedUser;
                ((Participant) userToUpdate).setTelephone(participantUpdated.getTelephone());

            } else if (updatedUser instanceof Personnel) {
                System.out.println("Type d'utilisateur : Personnel");
                Personnel personnelUpdated = (Personnel) updatedUser;
                ((Personnel) userToUpdate).setRoleEvent(personnelUpdated.getRoleEvent());
                ((Personnel) userToUpdate).setDisponibilites(personnelUpdated.getDisponibilites());
                ((Personnel) userToUpdate).setCompetences(personnelUpdated.getCompetences());
                ((Personnel) userToUpdate).setImageUrl(personnelUpdated.getImageUrl());
            } else {
                System.out.println("Type d'utilisateur inconnu : " + updatedUser.getClass().getName());
            }

            // Mise à jour des champs communs
            userToUpdate.setNom(updatedUser.getNom());
            userToUpdate.setPrenom(updatedUser.getPrenom());
            userToUpdate.setEmail(updatedUser.getEmail());

            // Encoder le mot de passe s'il a changé
            if (updatedUser.getMotDePasse() != null && !updatedUser.getMotDePasse().isEmpty()) {
                System.out.println("Mot de passe modifié : encodage...");
                userToUpdate.setMotDePasse(encoder.encode(updatedUser.getMotDePasse()));
            }

            User updated = userService.updateUser(id, userToUpdate);

            System.out.println("Mise à jour réussie : " + updated.getId());
            return updated != null ? ResponseEntity.ok(updated) : ResponseEntity.notFound().build();
        }

        System.out.println("Utilisateur non trouvé pour l'ID : " + id);
        return ResponseEntity.notFound().build();
    }
}


















/*    @PutMapping("/update/{id}")
    public ResponseEntity<User> updateUser(@PathVariable String id, @RequestBody User updatedUser, Authentication authentication) {
        String currentUserId = authentication.getName();

        boolean isAdmin = authentication.getAuthorities().stream()
                .anyMatch(auth -> auth.getAuthority().equals("ROLE_ADMIN"));
        boolean isPersonnel = authentication.getAuthorities().stream()
                .anyMatch(auth -> auth.getAuthority().equals("ROLE_PERSONNEL"));

        User userToModify = userService.getUserById(id);
        if (userToModify == null) {
            return ResponseEntity.notFound().build();
        }

        // Règles d'autorisation :
        // - Admin peut tout modifier
        // - Un personnel peut uniquement modifier son propre compte
        // - Un participant peut uniquement modifier son propre compte
        if (!isAdmin && !currentUserId.equals(id)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build(); // Non autorisé
        }

        // Mise à jour des champs communs
        userToModify.setNom(updatedUser.getNom());
        userToModify.setPrenom(updatedUser.getPrenom());
        userToModify.setEmail(updatedUser.getEmail());

        if (updatedUser.getMotDePasse() != null && !updatedUser.getMotDePasse().isEmpty()) {
            userToModify.setMotDePasse(encoder.encode(updatedUser.getMotDePasse()));
        }

        // Mise à jour spécifique selon le type
        if (updatedUser instanceof Participant && userToModify instanceof Participant) {
            ((Participant) userToModify).setTelephone(((Participant) updatedUser).getTelephone());
        } else if (updatedUser instanceof Personnel && userToModify instanceof Personnel) {
            ((Personnel) userToModify).setRoleEvent(((Personnel) updatedUser).getRoleEvent());
            ((Personnel) userToModify).setDisponibilites(((Personnel) updatedUser).getDisponibilites());
            ((Personnel) userToModify).setCompetences(((Personnel) updatedUser).getCompetences());
            ((Personnel) userToModify).setImageUrl(((Personnel) updatedUser).getImageUrl());
        }

        User updated = userService.updateUser(id, userToModify);
        return ResponseEntity.ok(updated);
    }
}
*/