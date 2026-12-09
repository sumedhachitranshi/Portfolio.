package com.portfolio.demo.repository;

import com.portfolio.demo.model.ResumeLead;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface ResumeLeadRepository extends JpaRepository<ResumeLead, Long> {
    Optional<ResumeLead> findTopByEmailOrderByCreatedAtDesc(String email);
    List<ResumeLead> findAllByOrderByCreatedAtDesc();
}