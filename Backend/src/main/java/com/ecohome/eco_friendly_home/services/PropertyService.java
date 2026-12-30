
package com.ecohome.eco_friendly_home.services;

import java.util.List;

import org.springframework.stereotype.Service;

import com.ecohome.eco_friendly_home.entity.Property;
import com.ecohome.eco_friendly_home.repository.PropertyRepository;

@Service
public class PropertyService {

    private final PropertyRepository propertyRepository;

    public PropertyService(PropertyRepository propertyRepository) {
        this.propertyRepository = propertyRepository;
    }

    // 1. Get All Properties
    public List<Property> getAllProperties() {
        return propertyRepository.findAll();
    }

    // 2. Search Properties
    public List<Property> searchProperties(String location, String type) {

        if (location != null && location.isBlank()) {
            location = null;
        }

        if (type != null && type.isBlank()) {
            type = null;
        }

        return propertyRepository.searchProperties(location, type);
    }

    // 3. Add New Property
    public Property saveProperty(Property property) {
        return propertyRepository.save(property);
    }

    // 4. Get Property By ID
    public Property getPropertyById(Long id) {
        return propertyRepository.findById(id).orElse(null);
    }

    // 5. Update Property
    public Property updateProperty(Long id, Property updatedProperty) {

        Property existingProperty =
                propertyRepository.findById(id).orElse(null);

        if (existingProperty == null) {
            return null;
        }

        existingProperty.setTitle(updatedProperty.getTitle());
        existingProperty.setLocation(updatedProperty.getLocation());
        existingProperty.setType(updatedProperty.getType());
        existingProperty.setPrice(updatedProperty.getPrice());
        existingProperty.setDescription(updatedProperty.getDescription());

        // Update images only when new image paths are provided
        if (updatedProperty.getImagePaths() != null
                && !updatedProperty.getImagePaths().isEmpty()) {

            existingProperty.setImagePaths(
                    updatedProperty.getImagePaths()
            );
        }

        return propertyRepository.save(existingProperty);
    }

    // 6. Delete Property
    public void deleteProperty(Long id) {
        propertyRepository.deleteById(id);
    }
}
