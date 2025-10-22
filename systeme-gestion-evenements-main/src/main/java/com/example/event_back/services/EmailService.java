package com.example.event_back.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {
    @Autowired
    private JavaMailSender mailSender;



    public void sendSimpleMessage(String to, String subject, String text) {
        try {
            System.out.println("Tentative d'envoi de mail à : " + to);
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom("solioswa857@gmail.com");
            message.setTo(to);
            message.setSubject(subject);
            message.setText(text);
            mailSender.send(message);
            System.out.println("Email envoyé avec succès !");
        } catch (Exception e) {
            System.out.println("Erreur lors de l'envoi de l'email : " + e.getMessage());
            e.printStackTrace();
        }
    }

}

