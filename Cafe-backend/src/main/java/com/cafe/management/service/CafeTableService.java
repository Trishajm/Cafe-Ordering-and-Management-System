package com.cafe.management.service;

import com.cafe.management.dto.CafeTableDTO;
import com.cafe.management.entity.Cafe;
import com.cafe.management.entity.CafeTable;
import com.cafe.management.entity.TableCategory;
import com.cafe.management.entity.TableStatus;
import com.cafe.management.repository.CafeRepository;
import com.cafe.management.repository.CafeTableRepository;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class CafeTableService {

    private final CafeTableRepository cafeTableRepository;
    private final CafeRepository cafeRepository;

    public CafeTable addTable(Long cafeId, CafeTable table) {

        Cafe cafe = cafeRepository.findById(cafeId)
                .orElseThrow(() -> new RuntimeException("Cafe not found"));

        table.setCafe(cafe);

        return cafeTableRepository.save(table);
    }

    public List<CafeTable> getTablesByCafe(Long cafeId) {
        return cafeTableRepository.findByCafe_Id(cafeId);
    }


    //===================update table=================================

    public CafeTable updateTable(Long tableId, CafeTableDTO dto, MultipartFile[] images) {

        CafeTable table = cafeTableRepository.findById(tableId)
                .orElseThrow(() -> new RuntimeException("Table not found"));

        table.setTableNumber(dto.getTableNumber());
        table.setCapacity(dto.getCapacity());
        table.setCategory(TableCategory.valueOf(dto.getCategory()));
        table.setStatus(TableStatus.valueOf(dto.getStatus()));
        table.setPlace(dto.getPlace());
        table.setNotes(dto.getNotes());

        List<String> imagePaths = new ArrayList<>();

        if (images != null) {
            for (MultipartFile file : images) {

                String fileName = UUID.randomUUID() + "_" + file.getOriginalFilename();

                Path path = Paths.get("uploads", fileName);

                try {
                    Files.copy(file.getInputStream(), path);
                } catch (IOException e) {
                    throw new RuntimeException(e);
                }

                imagePaths.add("/uploads/" + fileName);
            }
        }

        table.getImages().addAll(imagePaths);

        return cafeTableRepository.save(table);
    }


    public void deleteTable(Long tableId) {
        cafeTableRepository.deleteById(tableId);
    }

    public CafeTable createTable(Long cafeId,
                                 CafeTableDTO dto,
                                 MultipartFile[] images) {

        Cafe cafe = cafeRepository.findById(cafeId)
                .orElseThrow(() -> new RuntimeException("Cafe not found"));

        CafeTable table = new CafeTable();
        table.setTableNumber(dto.getTableNumber());
        table.setCapacity(dto.getCapacity());
        table.setCategory(TableCategory.valueOf(dto.getCategory()));
        table.setStatus(TableStatus.valueOf(dto.getStatus()));
        table.setPlace(dto.getPlace());
        table.setNotes(dto.getNotes());
        table.setCafe(cafe);

        List<String> imagePaths = new ArrayList<>();

        if(images != null){
            for(MultipartFile file : images){
                String fileName = UUID.randomUUID() + "_" + file.getOriginalFilename();

                try {

                    Path path = Paths.get("uploads/" + fileName);

                    Files.copy(file.getInputStream(), path);

                    imagePaths.add("/uploads/" + fileName);

                } catch (IOException e) {
                    throw new RuntimeException("Failed to upload image", e);
                }




            }
        }

        table.setImages(imagePaths);

        return cafeTableRepository.save(table);
    }
}