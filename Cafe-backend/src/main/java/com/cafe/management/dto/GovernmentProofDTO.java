package com.cafe.management.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class GovernmentProofDTO {

    private String idType;     // AADHAR, PAN, PASSPORT, etc.
    private String idNumber;
    private String documentPath;
}
