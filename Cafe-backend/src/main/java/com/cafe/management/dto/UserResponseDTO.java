package com.cafe.management.dto;

import com.cafe.management.entity.Role;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserResponseDTO {

    private Long id;

    private String firstName;
    private String lastName;
    private String email;
    private String phone;

    private Role role;
    private boolean approved;
    private boolean rejected;

    private String city;
    private String state;
}