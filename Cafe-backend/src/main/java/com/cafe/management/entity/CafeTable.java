package com.cafe.management.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;
import com.fasterxml.jackson.annotation.JsonIgnore;



@Getter
@Setter
@Table(
        uniqueConstraints = {
                @UniqueConstraint(columnNames = {"cafe_id", "table_number"})
        }
)

@Entity
public class CafeTable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String tableNumber;

    @Column(nullable = false)
    private Integer capacity;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TableCategory category;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TableStatus status;

    private String place;

    private String notes;

    @ElementCollection
    private List<String> images;

    @ManyToOne
    @JsonIgnore
    @JoinColumn(name = "cafe_id", nullable = false)
    private Cafe cafe;
}