package com.portfolio.demo.controller;

import com.portfolio.demo.service.ResumeService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/resume")
@CrossOrigin(origins = "${app.frontend.url}", exposedHeaders = HttpHeaders.CONTENT_DISPOSITION)
public class ResumeController {

    private final ResumeService resumeService;

    @Value("${app.admin.secret}")
    private String adminSecret;

    public ResumeController(ResumeService resumeService) {
        this.resumeService = resumeService;
    }

    public record OtpRequest(
            @NotBlank @Email String email,
            @NotBlank String purpose
    ) {}

    public record VerifyRequest(
            @NotBlank @Email String email,
            @NotBlank String otp
    ) {}

    @PostMapping("/request-otp")
    public ResponseEntity<?> requestOtp(@Valid @RequestBody OtpRequest request) {
        try {
            resumeService.generateAndSendOtp(request.email(), request.purpose());
            return ResponseEntity.ok(Map.of("message", "Verification code sent."));
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError()
                    .body(Map.of("error", "Email error: " + e.getMessage()));
        }
    }

    @PostMapping("/verify-download")
    public ResponseEntity<?> verifyAndDownload(@Valid @RequestBody VerifyRequest request) {
        try {
            Resource pdfResource = resumeService.verifyOtpAndGetResume(request.email(), request.otp());
            return ResponseEntity.ok()
                    .contentType(MediaType.APPLICATION_PDF)
                    .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"Sumedha_Chitranshi_Resume.pdf\"")
                    .body(pdfResource);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError()
                    .body(Map.of("error", "Download error: " + e.getMessage()));
        }
    }

    @GetMapping("/leads")
    public ResponseEntity<?> getLeads(
            @RequestHeader(value = "X-Admin-Key", required = false) String providedKey
    ) {
        if (providedKey == null || !providedKey.equals(adminSecret)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "Unauthorized access."));
        }
        return ResponseEntity.ok(resumeService.getAllLeads());
    }
}