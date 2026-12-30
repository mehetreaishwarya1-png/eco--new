
package com.ecohome.eco_friendly_home.services;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username}")
    private String senderEmail;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    // 1. Send Enquiry Confirmation Email to User
    public void sendEnquiryConfirmation(
            String toEmail,
            String name,
            String propertyName) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setFrom(senderEmail);
        message.setTo(toEmail);
        message.setSubject("Eco-Friendly Home - Enquiry Received");

        message.setText(
            "Hello " + name + ",\n\n" +
            "Thank you for your interest in Eco-Friendly Home!\n\n" +
            "We have successfully received your enquiry for:\n" +
            propertyName + "\n\n" +
            "Our team will contact you soon.\n\n" +
            "Thank you for choosing Eco-Friendly Home.\n\n" +
            "Regards,\n" +
            "Eco-Friendly Home Team"
        );

        mailSender.send(message);
    }

    // 2. Send Admin Contact Email to User
    public void sendAdminContactEmail(
            String toEmail,
            String name,
            String propertyName,
            String adminMessage) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setFrom(senderEmail);
        message.setTo(toEmail);
        message.setSubject("Eco-Friendly Home - Admin Response");

        message.setText(
            "Hello " + name + ",\n\n" +
            "Our Admin team has contacted you regarding your property enquiry.\n\n" +
            "Property: " + propertyName + "\n\n" +
            "Message from Admin:\n" +
            adminMessage + "\n\n" +
            "Thank you,\n" +
            "Eco-Friendly Home Team"
        );

        mailSender.send(message);
    }
}
