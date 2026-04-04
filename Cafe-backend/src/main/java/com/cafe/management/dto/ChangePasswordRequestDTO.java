package com.cafe.management.dto;

import lombok.Data;

@Data
public class ChangePasswordRequestDTO {
    private String email;
    private String oldPassword;
    private String newPassword;
    private String confirmPassword;
}