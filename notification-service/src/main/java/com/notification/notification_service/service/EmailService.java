package com.notification.notification_service.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class EmailService {

    private final JavaMailSender mailSender;

    public void sendOtp(String email, String otp) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email);
        message.setSubject("OTP Varification");
        message.setText("User OTP is : " + otp);
        mailSender.send(message);
        log.info("Otp send to mail Successfully, Done it");
    }

    public void sendRainAlertMail(String city, String email, String rainProbability) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email);
        message.setSubject("Rain Alert - " + city);
        message.setText(
                "Heavy rain is expected in " + city +
                        ".\nRain Probability: " + rainProbability + "%" +
                        "\n\nTeam AgroSarthi\nThanks"
        );

        mailSender.send(message);

        log.info("Rain alert mail sent to {}", email);
    }

    public void sendTaskCompleteMail(String email, String task) {

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email);
        message.setSubject("Task Completed Successfully :)");
        message.setText("Task Completed Successful\n\nTask is ' " + task + " ' Completed Successfully !\n\n\n Thanks\nTeam AgroSarthi");

        mailSender.send(message);
        log.info("Task Completed alert mail sent to {}", email);
    }

    public void sendUserRegisterConformationMail(String name, String email) {
        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(email);
        message.setSubject("Registration Conformation !");
        message.setText(name + " has been successfully Registered conformed\n\n\nThanks " + name + "\nTeam AgroSarthi");

        mailSender.send(message);
    }
}
