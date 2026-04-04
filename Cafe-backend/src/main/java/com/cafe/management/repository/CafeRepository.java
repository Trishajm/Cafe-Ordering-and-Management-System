package com.cafe.management.repository;

import com.cafe.management.entity.Cafe;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
@Repository
public interface CafeRepository extends JpaRepository<Cafe, Long> {

    // This will help us get all cafes of one owner
    List<Cafe> findByOwnerId(Long ownerId);
}