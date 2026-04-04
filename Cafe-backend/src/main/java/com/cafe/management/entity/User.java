package com.cafe.management.entity;

import jakarta.persistence.*;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import lombok.Getter;
import lombok.Setter;
@Getter
@Setter
@Entity
public class User {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    /* ================= BASIC LOGIN INFO ================= */

    @Column(unique = true, nullable = false)
    private String email;

    @Column(nullable = true)
    private String password;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Role role;

    // ADMIN approval
    @Column(nullable = false)
    private boolean approved = false;


    @Column(nullable=false)
    private boolean rejected =false;

//     Force reset password after first login
    @Column(name="password_reset_required",nullable = false)
    private boolean passwordResetRequired=false;

//    @Column(name="password_reset_required",nullable = false)
//    private boolean tempPasswordRequired=false;

    /* ================= PERSONAL DETAILS ================= */

    private String firstName;
    private String lastName;
    private String phone;
    private String contactNo;
    private String gender;
    private String maritalStatus;
    private LocalDate dob;

    /* ================= ADDRESS ================= */

    private String street;
    private String city;
    private String state;
    private String pincode;

    /* ================= ACADEMIC ================= */

    /* ================= WORK EXPERIENCE ================= */

    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<AcademicInfo> academicInfoList = new ArrayList<>();

    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<WorkExperience> workExperienceList = new ArrayList<>();

    /* ================= GOVERNMENT PROOF ================= */

    private String idType;
    private String idNumber;
    private String documentPath; // file path or URL

    /* ================= CONSTRUCTORS ================= */

    public User() {}

    /* ================= GETTERS & SETTERS ================= */

    public Long getId() {
        return id;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getPassword() {
        return password;
    }

    public Role getRole() {
        return role;
    }

    public void setRole(Role role) {
        this.role = role;
    }



    public void setApproved(boolean approved) {
        this.approved = approved;
    }


    public boolean isApproved()
    {
        return approved;
    }

    public boolean isRejected(){
        return rejected;
    }

    public void setRejected(boolean rejected)
    {
        this.rejected=rejected;
    }

    public boolean isPasswordResetRequired() {
        return passwordResetRequired;
    }

    public void setPasswordResetRequired(boolean passwordResetRequired) {
        this.passwordResetRequired = passwordResetRequired;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public String getMaritalStatus() {
        return maritalStatus;
    }

    public void setMaritalStatus(String maritalStatus) {
        this.maritalStatus = maritalStatus;
    }

    public LocalDate getdob() {
        return dob;
    }

    public void setDateOfBirth(LocalDate dateOfBirth) {
        this.dob = dob;
    }

    public String getStreet() {
        return street;
    }

    public void setStreet(String street) {
        this.street = street;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }

    public String getPincode() {
        return pincode;
    }

    public void setPincode(String pincode) {
        this.pincode = pincode;
    }



    public String getIdType() {
        return idType;
    }

    public void setIdType(String idType) {
        this.idType = idType;
    }

    public String getIdNumber() {
        return idNumber;
    }

    public void setIdNumber(String idNumber) {
        this.idNumber = idNumber;
    }

    public String getDocumentPath() {
        return documentPath;
    }

    public void setDocumentPath(String documentPath) {
        this.documentPath = documentPath;
    }
}