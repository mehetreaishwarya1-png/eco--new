
package com.ecohome.eco_friendly_home.controller;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.ecohome.eco_friendly_home.entity.User;
import com.ecohome.eco_friendly_home.repository.UserRepository;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = {
    "http://localhost:5173",
    "http://localhost:5174"
})
public class UserProfileController {

    private final UserRepository userRepository;

    private final Path uploadDirectory =
            Paths.get("uploads").toAbsolutePath().normalize();

    public UserProfileController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // Get Logged-in User Profile
    @GetMapping("/profile")
    public ResponseEntity<?> getProfile(Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email).orElse(null);

        if (user == null) {
            return ResponseEntity.notFound().build();
        }

        Map<String, Object> response = new HashMap<>();

        response.put("id", user.getId());
        response.put("name", user.getName());
        response.put("email", user.getEmail());
        response.put("role", user.getRole());
        response.put("profileImage", user.getProfileImage());

        return ResponseEntity.ok(response);
    }

    // Upload or Change Profile Image
    @PostMapping(
        value = "/profile-image",
        consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<?> uploadProfileImage(
            @RequestParam("file") MultipartFile file,
            Authentication authentication) {

        try {

            String email = authentication.getName();

            User user = userRepository.findByEmail(email).orElse(null);

            if (user == null) {
                return ResponseEntity.notFound().build();
            }

            // Check empty file
            if (file == null || file.isEmpty()) {
                return ResponseEntity.badRequest()
                        .body(Map.of(
                            "message", "Please select an image."
                        ));
            }

            // Check file size (5 MB)
            if (file.getSize() > 5 * 1024 * 1024) {
                return ResponseEntity.badRequest()
                        .body(Map.of(
                            "message", "Image size must be less than 5 MB."
                        ));
            }

            // Check original file name
            String originalName = file.getOriginalFilename();

            if (originalName == null || !originalName.contains(".")) {
                return ResponseEntity.badRequest()
                        .body(Map.of(
                            "message", "Invalid image file."
                        ));
            }

            // Check extension
            String extension = originalName
                    .substring(originalName.lastIndexOf(".") + 1)
                    .toLowerCase();

            if (!List.of("jpg", "jpeg", "png", "webp")
                    .contains(extension)) {

                return ResponseEntity.badRequest()
                        .body(Map.of(
                            "message",
                            "Only JPG, JPEG, PNG and WEBP images are allowed."
                        ));
            }

            // Create uploads folder
            Files.createDirectories(uploadDirectory);

            // Generate unique file name
            String fileName = UUID.randomUUID() + "." + extension;

            Path destination = uploadDirectory
                    .resolve(fileName)
                    .normalize();

            // Security check
            if (!destination.startsWith(uploadDirectory)) {
                return ResponseEntity.badRequest()
                        .body(Map.of(
                            "message", "Invalid file path."
                        ));
            }

            // Save new image
            Files.copy(file.getInputStream(), destination);

            // Store image path in database
            String oldImage = user.getProfileImage();

            String imagePath = "/uploads/" + fileName;

            user.setProfileImage(imagePath);

            userRepository.save(user);

            // Delete previous profile image after saving new one
            deleteOldImage(oldImage);

            Map<String, Object> response = new HashMap<>();

            response.put("message", "Profile image uploaded successfully!");
            response.put("profileImage", imagePath);

            return ResponseEntity.ok(response);

        } catch (IOException e) {

            e.printStackTrace();

            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of(
                        "message", "Profile image upload failed."
                    ));
        }
    }

    // Remove Profile Image
    @DeleteMapping("/profile-image")
    public ResponseEntity<?> removeProfileImage(
            Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email).orElse(null);

        if (user == null) {
            return ResponseEntity.notFound().build();
        }

        String oldImage = user.getProfileImage();

        if (oldImage == null || oldImage.isBlank()) {
            return ResponseEntity.ok(
                    Map.of("message", "No profile image found.")
            );
        }

        user.setProfileImage(null);

        userRepository.save(user);

        deleteOldImage(oldImage);

        return ResponseEntity.ok(
                Map.of("message", "Profile image removed successfully!")
        );
    }

    // Delete Old Image Safely
    private void deleteOldImage(String imagePath) {

        if (imagePath == null || !imagePath.startsWith("/uploads/")) {
            return;
        }

        try {

            String fileName = imagePath.substring("/uploads/".length());

            Path filePath = uploadDirectory
                    .resolve(fileName)
                    .normalize();

            if (filePath.startsWith(uploadDirectory)) {
                Files.deleteIfExists(filePath);
            }

        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}
