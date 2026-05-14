package org.example.trade_bridge.service;

import lombok.RequiredArgsConstructor;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@lombok.extern.slf4j.Slf4j
public class EmailService {

    private final JavaMailSender mailSender;

    public void sendOtpEmail(String toEmail, String otpCode) {
        log.info("--------------------------------------------------");
        log.info("OTP FOR {}: {}", toEmail, otpCode);
        log.info("--------------------------------------------------");
        
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom("Trade Bridge <norbertndikumana@gmail.com>");
            message.setTo(toEmail);
            message.setSubject("Trade Bridge - Your Security OTP");
            message.setText("Welcome to Trade Bridge.\n\nYour one-time security code is: " + otpCode + "\n\nThis code will expire in 10 minutes. Please enter it to verify your action.\n\nIf you did not request this code, please ignore this email.");
            mailSender.send(message);
            log.info("EMAIL SENT SUCCESSFULLY TO {}", toEmail);
        } catch (Exception e) {
            log.error("FAILED TO SEND EMAIL TO {}: {}", toEmail, e.getMessage());
            log.error("EXCEPTION TYPE: {}", e.getClass().getName());
        }
    }

    public void sendPasswordResetEmail(String toEmail, String otpCode) {
        log.info("--------------------------------------------------");
        log.info("PASSWORD RESET CODE FOR {}: {}", toEmail, otpCode);
        log.info("--------------------------------------------------");

        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom("norbertndikumana@gmail.com");
            message.setTo(toEmail);
            message.setSubject("Trade Bridge - Password Reset Request");
            message.setText("We received a request to reset your password.\n\nYour reset code is: " + otpCode + "\n\nUse this code to complete your password reset. This code expires in 10 minutes.");
            mailSender.send(message);
        } catch (Exception e) {
            log.error("FAILED TO SEND PASSWORD RESET EMAIL TO {}: {}", toEmail, e.getMessage());
        }
    }
}
