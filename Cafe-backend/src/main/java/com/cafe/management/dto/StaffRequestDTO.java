package com.cafe.management.dto;

import com.cafe.management.entity.Address;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class StaffRequestDTO {

    private Long cafeId;
    private String role;

    private PersonalDetailsDTO personalDetails;
    private Address address;

    private List<AcademicInfoDTO> academicInfoList;
    private List<WorkExperienceDTO> workExperienceList;

    private GovernmentProofDTO governmentProof;

}