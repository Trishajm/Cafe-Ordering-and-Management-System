package com.cafe.management.dto;

public class LoginResponseDTO {

    private String message;
    private String token;
    private String role; // ✅ ADD THIS
    private boolean passwordResetRequired;
    private Long cafeId;
    private Long userId;

    // ✅ UPDATED constructor
    public LoginResponseDTO(String message, String token, String role, boolean passwordResetRequired, Long cafeId, Long userId) {
        this.message = message;
        this.token = token;
        this.role = role;
        this.passwordResetRequired = passwordResetRequired;
        this.cafeId = cafeId;
        this.userId=userId;
    }

    // getters only
    public String getMessage() {
        return message;
    }

    public String getToken() {
        return token;
    }

    public String getRole() {          // ✅ ADD THIS
        return role;
    }

    public boolean isPasswordResetRequired() {
        return passwordResetRequired;
    }

    public Long getCafeId(){
        return cafeId;
    }

    public Long getUserId()
    {
        return userId;
    }
}