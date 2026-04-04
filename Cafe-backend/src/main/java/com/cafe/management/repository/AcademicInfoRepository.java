package com.cafe.management.repository;

import com.cafe.management.entity.AcademicInfo;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AcademicInfoRepository
        extends JpaRepository<AcademicInfo, Long> {
}