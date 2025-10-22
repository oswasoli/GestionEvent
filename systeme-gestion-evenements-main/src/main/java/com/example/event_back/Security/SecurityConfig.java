package com.example.event_back.Security;


import com.example.event_back.services.MyUserDetailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.util.Arrays;
import java.util.List;


@Configuration
@EnableWebSecurity

public class SecurityConfig {

    @Autowired
    private MyUserDetailService myUserDetailService;

    @Autowired
    private JwtRequestFilter jwtRequestFilter;
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOrigins(List.of("http://localhost:4200"));
        configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"));
        configuration.setAllowedHeaders(List.of("*"));
        configuration.setAllowCredentials(true);
        configuration.setMaxAge(3600L);
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }


    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http .cors(cors -> cors.configurationSource(corsConfigurationSource()))

                .csrf(csrf -> csrf.disable())  // Désactiver CSRF, car on utilise JWT
                .authorizeHttpRequests(auth -> auth
                        // Autoriser certaines routes sans authentification
                        .requestMatchers("/user/register").permitAll()
                        .requestMatchers("/authenticate").permitAll()
                        .requestMatchers("/auth/**").permitAll()
                        .requestMatchers("/api/categories/**").hasRole("ADMIN")
                        .requestMatchers("/api/affectations/**").permitAll()
                        .requestMatchers("/api/participants/**").hasRole("ADMIN")
                        .requestMatchers("/api/evenements/**").permitAll()
                       // .requestMatchers("/api/users/**").permitAll()
                        .requestMatchers("/api/personnel/**").permitAll()
                        // Accès sécurisé en fonction des rôles
                        .requestMatchers("/api/users/role/personnel").hasAnyRole("ADMIN", "PERSONNEL")
                        .requestMatchers(HttpMethod.DELETE, "/api/users/delete/**").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.PUT, "/api/users/update/**").hasAnyRole("ADMIN", "PERSONNEL")
                        .requestMatchers("/admin/**").hasRole("ADMIN")
                        .requestMatchers("/participant/**").hasRole("PARTICIPANT")
                        .requestMatchers("/personnel/**").hasRole("PERSONNEL")

                        .anyRequest().authenticated()
                )
                 .sessionManagement(session -> session
                         .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
                 )
                .userDetailsService(myUserDetailService)
                .addFilterBefore(jwtRequestFilter, UsernamePasswordAuthenticationFilter.class)  // Ajouter le filtre JWT avant le filtre standard
                .httpBasic(Customizer.withDefaults());  // Utilisation de la base pour les requêtes HTTP basiques
        return http.build();
    }


    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }
}


