
package com.ecohome.eco_friendly_home.services;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.ecohome.eco_friendly_home.dto.AuthResponse;
import com.ecohome.eco_friendly_home.dto.LoginRequest;
import com.ecohome.eco_friendly_home.dto.RegisterRequest;
import com.ecohome.eco_friendly_home.entity.User;
import com.ecohome.eco_friendly_home.repository.UserRepository;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    // REGISTER WITHOUT OTP
    @Transactional
    public AuthResponse register(RegisterRequest request) {

        String email = request.getEmail()
                .trim()
                .toLowerCase();

        if (userRepository.existsByEmail(email)) {
            throw new RuntimeException("Email already registered!");
        }

        User user = new User();

        user.setName(request.getName().trim());
        user.setEmail(email);

        // Encrypt password
        user.setPassword(
                passwordEncoder.encode(request.getPassword())
        );

        user.setContactNumber(request.getContactNumber());

        // New registration always gets USER role
        user.setRole("USER");

        // OTP verification not required
        user.setEmailVerified(true);
        user.setEnabled(true);

        // Save user
        User savedUser = userRepository.save(user);

        // Generate JWT token
        String token = jwtService.generateToken(
                savedUser.getEmail(),
                savedUser.getRole()
        );

        // Automatic login after registration
        return new AuthResponse(
                token,
                savedUser.getName(),
                savedUser.getEmail(),
                savedUser.getRole()
        );
    }

    // LOGIN
    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest request) {

        if (request.getEmail() == null ||
                request.getEmail().trim().isEmpty()) {
            throw new RuntimeException("Email is required!");
        }

        if (request.getPassword() == null ||
                request.getPassword().isEmpty()) {
            throw new RuntimeException("Password is required!");
        }

        String email = request.getEmail()
                .trim()
                .toLowerCase();

        // Find user by email
        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("Invalid email or password!")
                );

        // Check account status
        if (!user.isEnabled()) {
            throw new RuntimeException("Account is disabled!");
        }

        // Verify password
        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPassword())) {

            throw new RuntimeException("Invalid email or password!");
        }

        // Generate JWT token
        String token = jwtService.generateToken(
                user.getEmail(),
                user.getRole()
        );

        // Return login response
        return new AuthResponse(
                token,
                user.getName(),
                user.getEmail(),
                user.getRole()
        );
    }
}
