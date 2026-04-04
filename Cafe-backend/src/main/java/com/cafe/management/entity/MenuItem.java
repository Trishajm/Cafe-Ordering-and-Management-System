package com.cafe.management.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@Entity
public class MenuItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private String category;

    private String type;

    private double price;

    @Column(name="preparation_time")
    private Integer preparationTime;

    private String description;

    private boolean available;

    @JsonIgnore
    @ManyToOne
    @JoinColumn(name = "cafe_id")
    private Cafe cafe;
    @ElementCollection
    @CollectionTable(
            name = "menu_item_images",
            joinColumns = @JoinColumn(name = "menu_item_id")
    )
    @Column(name = "image_path")
    private List<String> images;


}