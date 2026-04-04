package com.cafe.management.service;

import com.cafe.management.dto.*;
import com.cafe.management.entity.*;
import com.cafe.management.repository.AcademicInfoRepository;
import com.cafe.management.repository.StaffRepository;
import com.cafe.management.repository.UserRepository;
import com.cafe.management.repository.WorkExperienceRepository;
import com.cafe.management.security.JwtUtil;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import com.cafe.management.dto.AdminDashboardStatsDTO;
import com.cafe.management.dto.ChangePasswordRequestDTO;

import java.util.*;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final AcademicInfoRepository academicInfoRepository;
    private final WorkExperienceRepository workExperienceRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthService(UserRepository userRepository,
                       AcademicInfoRepository academicInfoRepository,
                       WorkExperienceRepository workExperienceRepository,
                       PasswordEncoder passwordEncoder,
                       JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.academicInfoRepository=academicInfoRepository;
        this.workExperienceRepository=workExperienceRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    /* ================= SIGNUP ================= */

    @Transactional
    public void signup(SignupRequest request) {

        // ===== EMAIL CHECK =====
        if (userRepository.existsByEmail(
                request.getPersonalDetails().getEmail().toLowerCase())) {
            throw new RuntimeException("Email already registered");
        }

        validateSignup(request);

        // ===== USER =====
        User user = new User();

        PersonalDetailsDTO p = request.getPersonalDetails();
        user.setFirstName(p.getFirstName());
        user.setLastName(p.getLastName());
        user.setEmail(p.getEmail().toLowerCase());
        user.setPhone(p.getPhone());
        user.setContactNo(p.getContactNo());
        user.setGender(p.getGender());
        user.setMaritalStatus(p.getMaritalStatus());
        user.setDob(p.getDob());

        user.setRole(request.getRole());
        user.setApproved(false);
        user.setRejected(false);
        user.setPassword(null);
        user.setPasswordResetRequired(true);

        // ===== ADDRESS =====
        AddressDTO a = request.getAddress();
        user.setStreet(a.getStreet());
        user.setCity(a.getCity());
        user.setState(a.getState());
        user.setPincode(a.getPincode());

        // ===== GOVERNMENT PROOF =====
        GovernmentProofDTO g = request.getGovernmentProof();
        user.setIdType(g.getIdType());
        user.setIdNumber(g.getIdNumber());
        user.setDocumentPath("uploaded-later");

        // 🔑 SAVE USER FIRST (VERY IMPORTANT)
        userRepository.save(user);

        // ===== ACADEMIC INFO =====
        if (request.getAcademicInfoList() != null) {
            for (AcademicInfoDTO dto : request.getAcademicInfoList()) {

                AcademicInfo ac = new AcademicInfo();
                ac.setInstitutionName(dto.getInstitutionName());
                ac.setDegree(dto.getDegree());
                ac.setPassingYear(dto.getPassingYear());
                ac.setGrade(dto.getGrade());
                ac.setGradeInPercentage(dto.getGradeInPercentage());
                ac.setUser(user);

                academicInfoRepository.save(ac);
            }
        }

        // ===== WORK EXPERIENCE =====
        if (request.getWorkExperienceList() != null) {
            for (WorkExperienceDTO dto : request.getWorkExperienceList()) {

                WorkExperience we = new WorkExperience();
                we.setCompanyName(dto.getCompanyName());
                we.setDesignation(dto.getDesignation());
                we.setStartDate(dto.getStartDate());
                we.setEndDate(dto.getEndDate());
                we.setCurrentlyWorking(dto.getCurrentlyWorking());
                we.setCtc(dto.getCtc());
                we.setReasonForLeaving(dto.getReasonForLeaving());
                we.setUser(user);

                workExperienceRepository.save(we);
            }
        }
    }
    /* ================= VALIDATION ================= */

    private void validateSignup(SignupRequest r) {

        PersonalDetailsDTO p = r.getPersonalDetails();
        AddressDTO a = r.getAddress();
        GovernmentProofDTO g = r.getGovernmentProof();

        if (p == null || isBlank(p.getFirstName()) || isBlank(p.getLastName())
                || isBlank(p.getEmail()) || isBlank(p.getPhone())) {
            throw new RuntimeException("Missing mandatory personal details");
        }

        if (a == null || isBlank(a.getStreet()) || isBlank(a.getCity())
                || isBlank(a.getState()) || isBlank(a.getPincode())) {
            throw new RuntimeException("Address is mandatory");
        }

        if (g == null || isBlank(g.getIdType()) || isBlank(g.getIdNumber())) {
            throw new RuntimeException("Government proof is mandatory");
        }

        if (r.getRole() == Role.OWNER) {

            if (r.getAcademicInfoList() == null || r.getAcademicInfoList().isEmpty()) {
                throw new RuntimeException("Academic details mandatory for Cafe Owner");
            }

            if (r.getWorkExperienceList() == null || r.getWorkExperienceList().isEmpty()) {
                throw new RuntimeException("Work experience mandatory for Cafe Owner");
            }
        }
    }

    /* ================= LOGIN ================= */

    @Autowired
    private StaffRepository staffRepository;

    public LoginResponseDTO login(String email, String password) {

        if (email == null || password == null) {
            throw new RuntimeException("Email or password missing");
        }

        email = email.trim().toLowerCase();

        // ---------- CHECK USER TABLE ----------
        Optional<User> userOpt = userRepository.findByEmail(email);

        if (userOpt.isPresent()) {

            User user = userOpt.get();

            if (!user.isApproved() && user.getRole() != Role.ADMIN) {
                throw new RuntimeException("Account not approved");
            }

            if (!passwordEncoder.matches(password, user.getPassword())) {
                throw new RuntimeException("Invalid email or password");
            }

            String token = jwtUtil.generateToken(
                    user.getEmail(),
                    user.getRole().name()
            );

            return new LoginResponseDTO(
                    "Login successful",
                    token,
                    user.getRole().name(),
                    user.isPasswordResetRequired(),
                    null,
                    user.getId()


            );
        }

        // ---------- CHECK STAFF TABLE ----------
        Optional<Staff> staffOpt = staffRepository.findByEmail(email);

        if (staffOpt.isPresent()) {

            Staff staff = staffOpt.get();

            if (!staff.getStatus().equals("APPROVED")) {
                throw new RuntimeException("Staff not approved yet");
            }

            if (!passwordEncoder.matches(password, staff.getPassword())) {
                throw new RuntimeException("Invalid email or password");
            }

            String token = jwtUtil.generateToken(
                    staff.getEmail(),
                    staff.getRole()
            );

            return new LoginResponseDTO(
                    "Login successful",
                    token,
                    staff.getRole(),
                    staff.isPasswordResetRequired(),
                    staff.getCafe().getId(),
                    null
            );
        }

        throw new RuntimeException("Invalid email or password");
    }

    /* ================= ADMIN ================= */

    public List<UserResponseDTO> getPendingUsers() {
        return userRepository.findByApprovedFalse()
                .stream()
                .map(this::mapToUserResponse)
                .toList();
    }

    public void approveUser(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        String tempPassword = generateTempPassword();

        user.setApproved(true);
        user.setPassword(passwordEncoder.encode(tempPassword));
        user.setPasswordResetRequired(true);

        userRepository.save(user);

        System.out.println("TEMP PASSWORD for " + user.getEmail() + " : " + tempPassword);
    }

    public void rejectUser(Long userId) {
        userRepository.deleteById(userId);
    }

    /* ================= PASSWORD RESET ================= */

    public void resetPassword(ResetPasswordRequestDTO request) {

        String email = request.getEmail().trim().toLowerCase();

        // ---------- CHECK USER TABLE ----------
        Optional<User> userOpt = userRepository.findByEmail(email);

        if (userOpt.isPresent()) {

            User user = userOpt.get();

            if (!passwordEncoder.matches(request.getOldPassword(), user.getPassword())) {
                throw new RuntimeException("Old password incorrect");
            }

            if (!request.getNewPassword().equals(request.getConfirmPassword())) {
                throw new RuntimeException("Passwords do not match");
            }

            user.setPassword(passwordEncoder.encode(request.getNewPassword()));
            user.setPasswordResetRequired(false);

            userRepository.save(user);
            return;
        }

        // ---------- CHECK STAFF TABLE ----------
        Optional<Staff> staffOpt = staffRepository.findByEmail(email);

        if (staffOpt.isPresent()) {

            Staff staff = staffOpt.get();

            if (!passwordEncoder.matches(request.getOldPassword(), staff.getPassword())) {
                throw new RuntimeException("Old password incorrect");
            }

            if (!request.getNewPassword().equals(request.getConfirmPassword())) {
                throw new RuntimeException("Passwords do not match");
            }

            staff.setPassword(passwordEncoder.encode(request.getNewPassword()));
            staff.setPasswordResetRequired(false);

            staffRepository.save(staff);
            return;
        }

        throw new RuntimeException("User not found");
    }

    /* ================= UTIL ================= */

    private String generateTempPassword() {
        return UUID.randomUUID().toString().replace("-", "").substring(0, 8);
    }

    private boolean isBlank(String v) {
        return v == null || v.trim().isEmpty();
    }

    private UserResponseDTO mapToUserResponse(User user) {
        return new UserResponseDTO(
                user.getId(),
                user.getFirstName(),
                user.getLastName(),
                user.getEmail(),
                user.getPhone(),
                user.getRole(),
                user.isApproved(),
                user.isRejected(),
                user.getCity(),
                user.getState()
        );
    }

    public AdminDashboardStatsDTO getDashboardStats() {

        long totalUsers = userRepository.count();

        long pendingUsers =
                userRepository.countByApprovedFalseAndRejectedFalse();

        long approvedUsers =
                userRepository.countByApprovedTrue();

        long rejectedUsers =
                userRepository.countByRejectedTrue();

        // 🔹 ROLE DISTRIBUTION (THIS WAS MISSING)
        Map<String, Long> roleDistribution = new HashMap<>();

        List<Object[]> roles = userRepository.countUsersByRole();
        for (Object[] row : roles) {
            roleDistribution.put(
                    row[0].toString(),
                    (Long) row[1]
            );
        }

        AdminDashboardStatsDTO dto = new AdminDashboardStatsDTO();
        dto.setTotalUsers(totalUsers);
        dto.setPendingUsers(pendingUsers);
        dto.setApprovedUsers(approvedUsers);
        dto.setRejectedUsers(rejectedUsers);
        dto.setRoleDistribution(roleDistribution); // ✅ IMPORTANT

        return dto;
    }

    public void changePassword(ChangePasswordRequestDTO request) {

        String email = request.getEmail().trim().toLowerCase();

        // ---------- CHECK USER TABLE ----------
        Optional<User> userOpt = userRepository.findByEmail(email);

        if (userOpt.isPresent()) {

            User user = userOpt.get();

            if (!passwordEncoder.matches(request.getOldPassword(), user.getPassword())) {
                throw new RuntimeException("Old password incorrect");
            }

            if (!request.getNewPassword().equals(request.getConfirmPassword())) {
                throw new RuntimeException("Passwords do not match");
            }

            user.setPassword(passwordEncoder.encode(request.getNewPassword()));
            user.setPasswordResetRequired(false);

            userRepository.save(user);
            return;
        }

        // ---------- CHECK STAFF TABLE ----------
        Optional<Staff> staffOpt = staffRepository.findByEmail(email);

        if (staffOpt.isPresent()) {

            Staff staff = staffOpt.get();

            if (!passwordEncoder.matches(request.getOldPassword(), staff.getPassword())) {
                throw new RuntimeException("Old password incorrect");
            }

            if (!request.getNewPassword().equals(request.getConfirmPassword())) {
                throw new RuntimeException("Passwords do not match");
            }

            staff.setPassword(passwordEncoder.encode(request.getNewPassword()));
            staff.setPasswordResetRequired(false);

            staffRepository.save(staff);
            return;
        }

        throw new RuntimeException("User not found");
    }
}