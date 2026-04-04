package com.cafe.management.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendTempPassword(String toEmail, String tempPassword) {

        System.out.println("Sending email to: "+ toEmail);
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom("trisha2005a@gmail.com");
        message.setTo(toEmail);
        message.setSubject("Cafe Management - Account Approved");
        message.setText(
                "Your account has been approved by admin.\n\n" +
                        "Temporary Login Password: " + tempPassword + "\n\n" +
                        "Please login and change your password immediately."
        );

        mailSender.send(message);
    }

    public void sendStaffApprovalMail(String toEmail, String tempPassword) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(toEmail);
        message.setSubject("Cafe Staff Account Approved");

        message.setText(
                "Hello,\n\n" +
                        "Your staff account has been approved by the Cafe Owner.\n\n" +
                        "Temporary Password: " + tempPassword +
                        "\n\nPlease login and reset your password immediately.\n\n" +
                        "Regards,\nCafe Management System"
        );

        mailSender.send(message);
    }

}