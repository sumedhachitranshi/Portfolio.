package com.portfolio.demo.controller;

import com.portfolio.demo.model.ContactMessage;
import com.portfolio.demo.repository.ContactMessageRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "${app.frontend.url}")
public class ContactController {

    private final ContactMessageRepository contactMessageRepository;

    @Value("${app.admin.secret}")
    private String adminSecret;

    public ContactController(ContactMessageRepository contactMessageRepository) {
        this.contactMessageRepository = contactMessageRepository;
    }

    public record ContactRequest(
            @NotBlank String name,
            @NotBlank @Email String email,
            @NotBlank String message
    ) {}

    @PostMapping
    public ResponseEntity<?> saveContactMessage(@Valid @RequestBody ContactRequest request) {
        ContactMessage contactMessage = new ContactMessage();
        contactMessage.setName(request.name().trim());
        contactMessage.setEmail(request.email().trim().toLowerCase());
        contactMessage.setMessage(request.message().trim());

        contactMessageRepository.save(contactMessage);

        return ResponseEntity.ok(Map.of("message", "Message saved successfully."));
    }

    @GetMapping("/messages")
    public ResponseEntity<?> getAllMessages(
            @RequestHeader(value = "X-Admin-Key", required = false) String providedKey
    ) {
        if (providedKey == null || !providedKey.equals(adminSecret)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "Unauthorized access."));
        }
        return ResponseEntity.ok(contactMessageRepository.findAllByOrderByCreatedAtDesc());
    }
}
