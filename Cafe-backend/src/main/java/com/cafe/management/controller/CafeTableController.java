package com.cafe.management.controller;

import com.cafe.management.dto.CafeTableDTO;
import com.cafe.management.entity.CafeTable;
import com.cafe.management.repository.CafeTableRepository;
import com.cafe.management.service.CafeTableService;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class CafeTableController {

    private final CafeTableService cafeTableService;

    @Autowired
    private CafeTableRepository cafeTableRepository;
    // ➕ Add table
    @PostMapping("/owner/cafes/{cafeId}/tables")
    public ResponseEntity<CafeTable> addTable(
            @PathVariable Long cafeId,
            @RequestPart("table") CafeTableDTO tableDTO,
            @RequestPart(value = "images", required = false) MultipartFile[] images
    ) {

        return ResponseEntity.ok(
                cafeTableService.createTable(cafeId, tableDTO, images)
        );
    }

    // 📋 Get tables by cafe
    @GetMapping("/owner/cafes/{cafeId}/tables")
    public ResponseEntity<List<CafeTable>> getTables(
            @PathVariable Long cafeId) {

        return ResponseEntity.ok(
                cafeTableService.getTablesByCafe(cafeId)
        );
    }

    // ✏ Update table
    @PutMapping("/tables/{tableId}")
    public ResponseEntity<CafeTable> updateTable(
            @PathVariable Long tableId,
            @RequestPart("table") CafeTableDTO table,
            @RequestPart(value = "images", required = false) MultipartFile[] images
    ) {
        return ResponseEntity.ok(cafeTableService.updateTable(tableId, table, images));
    }

    // ❌ Delete table
    @DeleteMapping("/tables/{tableId}")
    public ResponseEntity<?> deleteTable(@PathVariable Long tableId) {

        cafeTableService.deleteTable(tableId);
        return ResponseEntity.ok("Table deleted successfully");
    }

    @GetMapping("/customer/cafes/{cafeId}/tables")
    public List<CafeTable> getTablesByCafe(@PathVariable Long cafeId){
        return cafeTableRepository.findByCafe_Id(cafeId);
    }


}