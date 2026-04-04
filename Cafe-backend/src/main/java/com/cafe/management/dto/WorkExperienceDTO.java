package com.cafe.management.dto;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
public class WorkExperienceDTO {

    private String companyName;
    private String designation;

    private LocalDate startDate;
    private LocalDate endDate;

    private Boolean currentlyWorking;


    private Double ctc;
    private String reasonForLeaving;
}
