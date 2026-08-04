package com.authservice.auth_service.security;

import com.authservice.auth_service.entity.Admin;
import com.authservice.auth_service.entity.Users;
import com.authservice.auth_service.repository.AdminRepository;
import com.authservice.auth_service.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {

    private final UserRepository userRepository;
    private final AdminRepository adminRepository;

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {

        Users user = userRepository.findByEmail(email).orElse(null);

        if (user != null) {
            return new User(
                    user.getEmail(),
                    user.getPassword(),
                    List.of(new SimpleGrantedAuthority(
                                    "ROLE_" + user.getRole().name()
                            )
                    )
            );
        }

        Admin admin = adminRepository.findByEmail(email).orElse(null);

        if (admin != null) {
            return new User(
                    admin.getEmail(),
                    admin.getPassword(),
                    List.of(new SimpleGrantedAuthority(
                                    "ROLE_" + admin.getRole().name()
                            )
                    )
            );
        }

        throw new UsernameNotFoundException("User Not Found : for CustomUserDetailsService.java file");

    }

}
