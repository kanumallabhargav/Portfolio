package com.bhargavk.portfolio.controller;

import com.bhargavk.portfolio.dto.AuthRequestDTO;
import com.bhargavk.portfolio.service.UserService;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@AllArgsConstructor
@Slf4j
@RequestMapping("/api/user")
public class AuthController {

    private final UserService userService;

    @PostMapping("/auth")
    public ResponseEntity<Boolean> authenticate(
            @RequestBody AuthRequestDTO request) {

        return ResponseEntity.ok(
                userService.authenticate(request.passcode())
        );
    }
}
