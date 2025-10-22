package com.example.event_back.controller;

import com.example.event_back.Security.JwtUtil;
import com.example.event_back.models.Personnel;
import com.example.event_back.models.User;
import com.example.event_back.repository.UserRepository;
import com.example.event_back.services.EmailService;
import com.example.event_back.services.MyUserDetailService;
import dto.JwtRequest;
import dto.JwtResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;


@RestController
@RequestMapping("/auth")
public class JwtAuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private MyUserDetailService userDetailsService;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder encoder; // pour vérifier les mots de passe encodés
    @Autowired
    private EmailService emailService;


    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        // Vérifier si l'email existe déjà
        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("error", "Email déjà utilisé"));
        }

        String rawPassword = user.getMotDePasse();

        user.setMotDePasse(encoder.encode(user.getMotDePasse()));

        User savedUser = userRepository.save(user);

        // Envoyer un email si c'est un personnel
        if ("Personnel".equalsIgnoreCase(user.getRole())) {
            String subject = "Bienvenue sur notre plateforme";
            String text = "Bonjour " + user.getPrenom() + ",\n\n"
                    + "Votre compte Personnel a été créé avec succès.\n"
                    + "Email : " + user.getEmail() + "\n"
                    + "Mot de passe : " + rawPassword + "\n\n"
                    + "Merci de changer votre mot de passe après la première connexion.\n\n"
                    + "Cordialement,\nL'équipe Support.";

            emailService.sendSimpleMessage(user.getEmail(), subject, text);
        }

        return ResponseEntity.ok(Map.of("message", "Inscription réussie"));
    }




    @PostMapping("/login") // <- on utilise login proprement ici
    public ResponseEntity<?> login(@RequestBody JwtRequest authRequest) {
        try {

            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(authRequest.getEmail(), authRequest.getMotDePasse())
            );
        } catch (BadCredentialsException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "Email ou mot de passe incorrect"));
        }

        final UserDetails userDetails = userDetailsService.loadUserByUsername(authRequest.getEmail());
        final String jwt = jwtUtil.generateToken(userDetails);

        Optional<User> userOptional = userRepository.findByEmail(authRequest.getEmail());
        if (userOptional.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", "Utilisateur introuvable"));
        }

        User user = userOptional.get();
        String role = user.getRole();

        // Charger aussi le rôle de l'utilisateur
      /*  Optional<User> userOptional = userRepository.findByEmail(authRequest.getEmail());
        String role = userOptional.map(User::getRole).orElse("unknown");
*/
        // Réponse avec le token + rôle
        Map<String, String> response = new HashMap<>();
        response.put("token", jwt);
        response.put("role", role);
        response.put("email", userOptional.get().getEmail());
        response.put("nom", userOptional.get().getNom());
        response.put("prenom", userOptional.get().getPrenom());
        response.put("id", userOptional.get().getId());


        if (user instanceof Personnel) {
            Personnel personnel = (Personnel) user;
            response.put("imageUrl", personnel.getImageUrl()); // ✅ Accès via cast
        } else {
            response.put("imageUrl", ""); // ou une image par défaut
        }





        return ResponseEntity.ok(response);
    }

}




