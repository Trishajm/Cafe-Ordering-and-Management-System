package com.cafe.management.dto;

import lombok.Getter;
import lombok.Setter;
import java.time.LocalDate;

@Getter
@Setter
public class PersonalDetailsDTO {

    private String firstName;
    private String lastName;

    private String email;
    private String phone;
    private String contactNo;

    private String gender;
    private String maritalStatus;

    private LocalDate dob;
}
