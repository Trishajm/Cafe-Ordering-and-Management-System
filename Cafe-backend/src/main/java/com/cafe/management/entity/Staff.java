package com.cafe.management.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
@Entity
public class Staff {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String role;   // CHEF / WAITER

    private String firstName;
    private String lastName;

    private String email;

    private String phone;
    private String contactNo;

    private String gender;
    private String maritalStatus;
    private LocalDate dob;

    private String status;  // PENDING / APPROVED / REJECTED

    private String password;
    private boolean passwordResetRequired=true;

    @ManyToOne
    @JoinColumn(name = "cafe_id",nullable=false)
    private Cafe cafe;
}