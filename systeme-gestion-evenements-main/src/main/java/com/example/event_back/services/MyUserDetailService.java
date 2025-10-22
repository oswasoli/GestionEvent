package com.example.event_back.services;


import com.example.event_back.models.Admin;
import com.example.event_back.models.Participant;
import com.example.event_back.models.Personnel;
import com.example.event_back.models.User;
import com.example.event_back.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;



import java.util.Optional;

@Service
    public class MyUserDetailService implements UserDetailsService {

        @Autowired
        private UserRepository userRepository;

        @Override
        public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
            Optional<User> user = userRepository.findByEmail(username);  // On peut utiliser email ou username
            if (user.isPresent()) {
                User userObj = user.get();
                return org.springframework.security.core.userdetails.User.builder()
                        .username(userObj.getEmail())
                        .password(userObj.getMotDePasse())
                        .roles(getRoles(userObj))  // Gestion dynamique des rôles
                        .build();
            } else {
                throw new UsernameNotFoundException(username);
            }
        }

        private String[] getRoles(User user) {
            // Ici, on récupère le rôle de l'utilisateur en fonction de son type
            if (user instanceof Admin) {
                return new String[]{"ADMIN"};
            } else if (user instanceof Personnel) {
                return new String[]{"PERSONNEL"};
            } else if (user instanceof Participant) {
                return new String[]{"PARTICIPANT"};
            }
            return new String[]{"USER"};  // Valeur par défaut
        }
    }

