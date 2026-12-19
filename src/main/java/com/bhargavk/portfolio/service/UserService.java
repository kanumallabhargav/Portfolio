package com.bhargavk.portfolio.service;

import com.bhargavk.portfolio.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserService {

    private final PasswordEncoder passwordEncoder;
    private final UserRepository userRepository;

    public boolean authenticate(String passcode) {

        String storedHash = userRepository.getStoredPasscodeHash();

        return storedHash != null &&
                passwordEncoder.matches(passcode, storedHash);
    }
}
