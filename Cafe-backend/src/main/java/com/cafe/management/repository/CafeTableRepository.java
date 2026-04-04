package com.cafe.management.repository;

import com.cafe.management.entity.CafeTable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CafeTableRepository extends JpaRepository<CafeTable, Long> {

    List<CafeTable> findByCafe_Id(Long cafeId);
}