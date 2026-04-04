package com.cafe.management.repository;

import com.cafe.management.entity.MenuItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MenuItemRepository extends JpaRepository<MenuItem, Long> {

    List<MenuItem> findByCafe_Id(Long cafeId);
}
