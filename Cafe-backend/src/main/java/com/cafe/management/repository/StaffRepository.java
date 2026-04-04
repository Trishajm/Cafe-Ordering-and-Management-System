package com.cafe.management.repository;

import com.cafe.management.entity.Staff;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface StaffRepository extends JpaRepository<Staff, Long> {

    List<Staff> findByCafeId(Long cafeId);

    List<Staff> findByCafeIdAndStatus(Long cafeId, String status);
    Optional<Staff> findByEmail(String email);

}