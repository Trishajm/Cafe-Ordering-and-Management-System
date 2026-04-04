package com.cafe.management.dto;

import com.cafe.management.entity.Role;
import java.util.List;

public class SignupRequest {

    /* ===== ROLE ===== */
    private Role role;

    /* ===== PERSONAL DETAILS ===== */
    private PersonalDetailsDTO personalDetails;

    /* ===== ADDRESS ===== */
    private AddressDTO address;

    /* ===== ACADEMIC DETAILS (MULTIPLE) ===== */
    private List<AcademicInfoDTO> academicInfoList;

    /* ===== WORK EXPERIENCE (MULTIPLE) ===== */
    private List<WorkExperienceDTO> workExperienceList;

    /* ===== GOVERNMENT PROOF ===== */
    private GovernmentProofDTO governmentProof;

    /* ===== GETTERS & SETTERS ===== */

    public Role getRole() {
        return role;
    }

    public void setRole(Role role) {
        this.role = role;
    }

    public PersonalDetailsDTO getPersonalDetails() {
        return personalDetails;
    }

    public void setPersonalDetails(PersonalDetailsDTO personalDetails) {
        this.personalDetails = personalDetails;
    }

    public AddressDTO getAddress() {
        return address;
    }

    public void setAddress(AddressDTO address) {
        this.address = address;
    }

    public List<AcademicInfoDTO> getAcademicInfoList() {
        return academicInfoList;
    }

    public void setAcademicInfoList(List<AcademicInfoDTO> academicInfoList) {
        this.academicInfoList = academicInfoList;
    }

    public List<WorkExperienceDTO> getWorkExperienceList() {
        return workExperienceList;
    }

    public void setWorkExperienceList(List<WorkExperienceDTO> workExperienceList) {
        this.workExperienceList = workExperienceList;
    }

    public GovernmentProofDTO getGovernmentProof() {
        return governmentProof;
    }

    public void setGovernmentProof(GovernmentProofDTO governmentProof) {
        this.governmentProof = governmentProof;
    }
}