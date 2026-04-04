package com.cafe.management.controller;

import com.cafe.management.dto.StaffRequestDTO;
import com.cafe.management.entity.Cafe;
import com.cafe.management.entity.Staff;
import com.cafe.management.repository.CafeRepository;
import com.cafe.management.repository.StaffRepository;
import com.cafe.management.service.EmailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Random;

@RestController
@RequestMapping("/api/staff")
@CrossOrigin
public class StaffController {

    @Autowired
    private StaffRepository staffRepository;

    @Autowired
    private CafeRepository cafeRepository;

    @Autowired
    private EmailService emailService;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // REGISTER STAFF
    @PostMapping("/register")
    public Staff registerStaff(@RequestBody StaffRequestDTO request) {

        Cafe cafe = cafeRepository.findById(request.getCafeId()).orElseThrow();

        Staff staff = new Staff();

        staff.setRole(request.getRole());

        // PERSONAL DETAILS
        staff.setFirstName(request.getPersonalDetails().getFirstName());
        staff.setLastName(request.getPersonalDetails().getLastName());
        staff.setEmail(request.getPersonalDetails().getEmail());
        staff.setPhone(request.getPersonalDetails().getPhone());
        staff.setContactNo(request.getPersonalDetails().getContactNo());
        staff.setGender(request.getPersonalDetails().getGender());
        staff.setMaritalStatus(request.getPersonalDetails().getMaritalStatus());
        staff.setDob(request.getPersonalDetails().getDob());

        // STATUS
        staff.setStatus("PENDING");

        staff.setCafe(cafe);

        return staffRepository.save(staff);
    }


    // GET STAFF OF A CAFE
    @GetMapping("/cafe/{cafeId}")
    public List<Staff> getCafeStaff(@PathVariable Long cafeId){
        return staffRepository.findByCafeId(cafeId);
    }


    // APPROVE STAFF
    @PutMapping("/approve/{id}")
    public Staff approveStaff(@PathVariable Long id){

        Staff staff = staffRepository.findById(id).orElseThrow();

        staff.setStatus("APPROVED");

        String tempPassword = generatePassword();
        staff.setPassword(passwordEncoder.encode(tempPassword));
        staff.setPasswordResetRequired(true);
        staffRepository.save(staff);

        // SEND EMAIL
        emailService.sendStaffApprovalMail(staff.getEmail(), tempPassword);

        return staff;
    }


    // REJECT STAFF
    @PutMapping("/reject/{id}")
    public Staff rejectStaff(@PathVariable Long id){

        Staff staff = staffRepository.findById(id).orElseThrow();

        staff.setStatus("REJECTED");

        return staffRepository.save(staff);
    }



    private String generatePassword(){
        Random random = new Random();
        return "Temp" + random.nextInt(9999);
    }

}