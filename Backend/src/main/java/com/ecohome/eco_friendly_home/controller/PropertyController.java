
package com.ecohome.eco_friendly_home.controller;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.ecohome.eco_friendly_home.dto.SmartSearchResponse;
import com.ecohome.eco_friendly_home.entity.Property;
import com.ecohome.eco_friendly_home.services.PropertyService;
import com.ecohome.eco_friendly_home.services.SmartSearchService;

@RestController
@RequestMapping("/api/properties")
@CrossOrigin(origins = {
    "http://localhost:5173",
    "http://localhost:5174"
})
public class PropertyController {

    private final PropertyService propertyService;
    private final SmartSearchService smartSearchService;

    private final Path uploadDirectory =
            Paths.get("uploads").toAbsolutePath().normalize();

    private static final long MAX_FILE_SIZE = 5 * 1024 * 1024;
    private static final int MAX_IMAGES = 10;

    public PropertyController(
            PropertyService propertyService,
            SmartSearchService smartSearchService) {

        this.propertyService = propertyService;
        this.smartSearchService = smartSearchService;
    }

    // =====================================
    // GET ALL PROPERTIES
    // =====================================

    @GetMapping
    public ResponseEntity<List<Property>> getAllProperties() {

        return ResponseEntity.ok(
                propertyService.getAllProperties()
        );
    }

    // =====================================
    // SEARCH PROPERTIES
    // =====================================

    @GetMapping("/search")
    public ResponseEntity<List<Property>> searchProperties(
            @RequestParam(required = false) String location,
            @RequestParam(required = false) String type) {

        return ResponseEntity.ok(
                propertyService.searchProperties(location, type)
        );
    }

    // =====================================
    // UPLOAD MULTIPLE PROPERTY IMAGES
    // =====================================

    @PostMapping(
        value = "/upload-images",
        consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<?> uploadImages(
            @RequestParam("files") List<MultipartFile> files) {

        List<String> uploadedPaths = new ArrayList<>();

        try {

            // Check selected images
            if (files == null || files.isEmpty()) {

                return ResponseEntity.badRequest().body(
                        Map.of("message", "Please select images.")
                );
            }

            // Maximum 10 images
            if (files.size() > MAX_IMAGES) {

                return ResponseEntity.badRequest().body(
                        Map.of(
                            "message",
                            "Maximum 10 images are allowed."
                        )
                );
            }

            // Create uploads folder
            Files.createDirectories(uploadDirectory);

            for (MultipartFile file : files) {

                // Check empty file
                if (file == null || file.isEmpty()) {

                    throw new IllegalArgumentException(
                            "Selected image is empty."
                    );
                }

                // Check image size
                if (file.getSize() > MAX_FILE_SIZE) {

                    throw new IllegalArgumentException(
                            "Each image must be less than 5 MB."
                    );
                }

                // Check file name
                String originalName = file.getOriginalFilename();

                if (originalName == null ||
                        !originalName.contains(".")) {

                    throw new IllegalArgumentException(
                            "Invalid image file."
                    );
                }

                // Get extension
                String extension = originalName
                        .substring(originalName.lastIndexOf(".") + 1)
                        .toLowerCase();

                // Allow only image extensions
                if (!List.of("jpg", "jpeg", "png", "webp")
                        .contains(extension)) {

                    throw new IllegalArgumentException(
                            "Only JPG, JPEG, PNG and WEBP images are allowed."
                    );
                }

                // Check MIME type
                String contentType = file.getContentType();

                if (contentType == null ||
                        !List.of(
                            "image/jpeg",
                            "image/png",
                            "image/webp"
                        ).contains(contentType.toLowerCase())) {

                    throw new IllegalArgumentException(
                            "Invalid image content type."
                    );
                }

                // Generate unique image name
                String fileName =
                        UUID.randomUUID() + "." + extension;

                Path destination = uploadDirectory
                        .resolve(fileName)
                        .normalize();

                // Security check
                if (!destination.startsWith(uploadDirectory)) {

                    throw new IllegalArgumentException(
                            "Invalid file path."
                    );
                }

                // Save image
                Files.copy(file.getInputStream(), destination);

                // Add image path
                String imagePath = "/uploads/" + fileName;

                uploadedPaths.add(imagePath);
            }

            // Return all uploaded image paths
            return ResponseEntity.ok(
                    Map.of(
                        "message", "Images uploaded successfully!",
                        "imagePaths", uploadedPaths
                    )
            );

        } catch (IllegalArgumentException e) {

            deleteUploadedFiles(uploadedPaths);

            return ResponseEntity.badRequest().body(
                    Map.of("message", e.getMessage())
            );

        } catch (IOException e) {

            deleteUploadedFiles(uploadedPaths);

            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(
                        Map.of(
                            "message",
                            "Image upload failed."
                        )
                    );
        }
    }

    // =====================================
    // DELETE PARTIALLY UPLOADED FILES
    // =====================================

    private void deleteUploadedFiles(List<String> imagePaths) {

        for (String imagePath : imagePaths) {

            try {

                String fileName =
                        imagePath.substring("/uploads/".length());

                Path filePath = uploadDirectory
                        .resolve(fileName)
                        .normalize();

                if (filePath.startsWith(uploadDirectory)) {
                    Files.deleteIfExists(filePath);
                }

            } catch (IOException | RuntimeException e) {

                System.err.println(
                        "Unable to delete image: " + imagePath
                );
            }
        }
    }

    // =====================================
    // ADD PROPERTY
    // =====================================

    @PostMapping
    public ResponseEntity<Property> addProperty(
            @Valid @RequestBody Property property) {

        Property savedProperty =
                propertyService.saveProperty(property);

        return ResponseEntity.ok(savedProperty);
    }

    // =====================================
    // GET PROPERTY BY ID
    // =====================================

    @GetMapping("/{id}")
    public ResponseEntity<Property> getPropertyById(
            @PathVariable Long id) {

        Property property =
                propertyService.getPropertyById(id);

        if (property == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(property);
    }

    // =====================================
    // UPDATE PROPERTY
    // =====================================

    @PutMapping("/{id}")
    public ResponseEntity<Property> updateProperty(
            @PathVariable Long id,
            @Valid @RequestBody Property property) {

        Property updated =
                propertyService.updateProperty(id, property);

        if (updated == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(updated);
    }

    // =====================================
    // DELETE PROPERTY
    // =====================================

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteProperty(
            @PathVariable Long id) {

        Property property =
                propertyService.getPropertyById(id);

        if (property == null) {
            return ResponseEntity.notFound().build();
        }

        propertyService.deleteProperty(id);

        return ResponseEntity.ok(
                "Property deleted successfully!"
        );
    }

    // =====================================
    // SMART SEARCH
    // =====================================

    @GetMapping("/smart-search")
    public ResponseEntity<SmartSearchResponse> smartSearch(
            @RequestParam String q) {

        SmartSearchResponse response =
                smartSearchService.search(q);

        return ResponseEntity.ok(response);
    }
}
