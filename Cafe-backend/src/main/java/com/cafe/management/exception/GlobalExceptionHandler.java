package com.cafe.management.exception;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

    // ✅ HANDLE DATABASE DUPLICATE ERRORS
    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<String> handleDataIntegrityViolation(DataIntegrityViolationException ex) {

        String message = ex.getMostSpecificCause().getMessage();

        if (message != null) {

            if (message.contains("fssai_license_number")) {
                return ResponseEntity
                        .status(HttpStatus.BAD_REQUEST)
                        .body("FSSAI number already registered");
            }

            if (message.contains("id_number")) {
                return ResponseEntity
                        .status(HttpStatus.BAD_REQUEST)
                        .body("Aadhar number already registered");
            }

            if (message.contains("email")) {
                return ResponseEntity
                        .status(HttpStatus.BAD_REQUEST)
                        .body("Email already registered");
            }
        }

        return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body("Duplicate value found");
    }

    // ✅ HANDLE CUSTOM RUNTIME ERRORS
    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<String> handleRuntimeException(RuntimeException ex) {

        return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body(ex.getMessage());
    }

    // ✅ HANDLE ANY OTHER UNKNOWN ERRORS
    @ExceptionHandler(Exception.class)
    public ResponseEntity<String> handleGeneralException(Exception ex) {

        return ResponseEntity
                .status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body("Something went wrong. Please try again.");
    }
}