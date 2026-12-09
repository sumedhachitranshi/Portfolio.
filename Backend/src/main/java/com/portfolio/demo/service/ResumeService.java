package com.portfolio.demo.service;

import com.portfolio.demo.model.ResumeLead;
import com.portfolio.demo.repository.ResumeLeadRepository;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ClassPathResource;
import org.springframework.core.io.Resource;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import java.io.UnsupportedEncodingException;
import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class ResumeService {

    private final ResumeLeadRepository repository;
    private final JavaMailSender mailSender;
    private final SecureRandom secureRandom = new SecureRandom();

    @Value("${spring.mail.username}")
    private String fromEmail;

    public ResumeService(ResumeLeadRepository repository, JavaMailSender mailSender) {
        this.repository = repository;
        this.mailSender = mailSender;
    }

    public void generateAndSendOtp(String email, String purpose)
            throws MessagingException, UnsupportedEncodingException {
        String otp = String.format("%06d", secureRandom.nextInt(1_000_000));

        ResumeLead lead = new ResumeLead();
        lead.setEmail(email.trim().toLowerCase());
        lead.setPurpose(purpose.trim());
        lead.setOtpCode(otp);
        lead.setOtpExpiresAt(LocalDateTime.now().plusMinutes(10));
        repository.save(lead);

        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
        helper.setFrom(fromEmail, "Sumedha Chitranshi");
        helper.setTo(lead.getEmail());
        helper.setSubject("Resume Download Verification Code");

        String html = """
            <div style="font-family: Arial, sans-serif; max-width: 480px; margin: auto; padding: 24px; background-color: #0A192F; color: #FFFFFF; border-radius: 10px;">
                <h2 style="color: #F59E0B; margin-bottom: 12px;">Resume Verification Code</h2>
                <p style="color: #CBD5E1; font-size: 15px;">Enter the 6-digit code below to verify your email and download my resume. Expires in 10 minutes.</p>
                <div style="background-color: #112240; padding: 16px; text-align: center; border-radius: 8px; margin: 20px 0; border: 1px solid #F59E0B;">
                    <span style="font-size: 28px; font-weight: bold; letter-spacing: 6px; color: #FFFFFF;">%s</span>
                </div>
            </div>
            """.formatted(otp);

        helper.setText(html, true);
        mailSender.send(message);
    }

    public Resource verifyOtpAndGetResume(String email, String otp) {
        ResumeLead lead = repository.findTopByEmailOrderByCreatedAtDesc(email.trim().toLowerCase())
                .orElseThrow(() -> new IllegalArgumentException("No verification request found for this email."));

        if (lead.getOtpCode() == null || !lead.getOtpCode().equals(otp.trim())) {
            throw new IllegalArgumentException("Invalid verification code.");
        }

        if (lead.getOtpExpiresAt() == null || lead.getOtpExpiresAt().isBefore(LocalDateTime.now())) {
            throw new IllegalArgumentException("Verification code expired. Please request a new one.");
        }

        Resource pdf = new ClassPathResource("static/Sumedha_Chitranshi_Resume.pdf");
        if (!pdf.exists()) {
            throw new IllegalStateException("Resume PDF missing at src/main/resources/static/Sumedha_Chitranshi_Resume.pdf");
        }

        lead.setVerified(true);
        lead.setOtpCode(null);
        repository.save(lead);

        return pdf;
    }

    public List<ResumeLead> getAllLeads() {
        return repository.findAllByOrderByCreatedAtDesc();
    }
}