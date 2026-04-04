package com.cafe.management.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AcademicInfoDTO {

    private String institutionName;
    private String degree;

    private Integer passingYear;          // wrapper type
    private String grade;
    private Double gradeInPercentage;     // percentage can be decimal
}