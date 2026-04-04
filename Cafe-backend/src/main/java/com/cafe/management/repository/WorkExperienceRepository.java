package com.cafe.management.repository;

import com.cafe.management.entity.WorkExperience;
import org.springframework.data.jpa.repository.JpaRepository;

public interface WorkExperienceRepository
        extends JpaRepository<WorkExperience, Long> {
}