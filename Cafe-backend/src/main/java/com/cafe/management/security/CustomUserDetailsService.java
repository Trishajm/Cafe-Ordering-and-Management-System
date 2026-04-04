package com.cafe.management.security;

import com.cafe.management.entity.Staff;
import com.cafe.management.entity.User;
import com.cafe.management.repository.StaffRepository;
import com.cafe.management.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    private final UserRepository userRepository;

    @Autowired
    private StaffRepository staffRepository;

    public CustomUserDetailsService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String email)
            throws UsernameNotFoundException {

        // check user table
        Optional<User> userOpt = userRepository.findByEmail(email);

        if (userOpt.isPresent()) {

            User user = userOpt.get();

            return org.springframework.security.core.userdetails.User
                    .withUsername(user.getEmail())
                    .password(user.getPassword())
                    .roles(user.getRole().name())
                    .build();
        }

        // check staff table
        Optional<Staff> staffOpt = staffRepository.findByEmail(email);

        if (staffOpt.isPresent()) {

            Staff staff = staffOpt.get();

            return org.springframework.security.core.userdetails.User
                    .withUsername(staff.getEmail())
                    .password(staff.getPassword())
                    .roles(staff.getRole())
                    .build();
        }

        throw new UsernameNotFoundException("User not found");
    }
}