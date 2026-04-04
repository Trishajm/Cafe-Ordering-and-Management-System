package com.cafe.management.service;

import com.cafe.management.entity.Cafe;
import com.cafe.management.repository.CafeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CafeService {

    @Autowired
    private CafeRepository cafeRepository;

    // ✅ Save cafe (owner can add multiple cafes)
    public Cafe registerCafe(Cafe cafe) {
        return cafeRepository.save(cafe);
    }

    // ✅ Get all cafes of a particular owner
    public List<Cafe> getCafesByOwner(Long ownerId) {
        return cafeRepository.findByOwnerId(ownerId);
    }

    // ✅ Get all cafes (admin / future use)
    public List<Cafe> getAllCafes() {
        return cafeRepository.findAll();
    }
    public Cafe saveCafe(Cafe cafe) {
        return cafeRepository.save(cafe);
    }

    public Cafe getCafeById(Long id) {
        return cafeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cafe not found"));
    }


}