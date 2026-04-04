package com.cafe.management.dto;

public class ResetPasswordRequestDTO {

    private String email;
    private String oldPassword;
    private String newPassword;

    public String confirmPassword;

    public String getEmail() {
        return email;
    }

    public String getOldPassword() {
        return oldPassword;
    }

    public String getNewPassword() {
        return newPassword;
    }

    public String getConfirmPassword(){ return confirmPassword;}
}