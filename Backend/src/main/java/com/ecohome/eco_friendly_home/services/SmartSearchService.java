
package com.ecohome.eco_friendly_home.services;

import java.util.List;
import java.util.Locale;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import org.springframework.stereotype.Service;

import com.ecohome.eco_friendly_home.dto.SmartSearchResponse;
import com.ecohome.eco_friendly_home.entity.Property;
import com.ecohome.eco_friendly_home.repository.PropertyRepository;

@Service
public class SmartSearchService {

    private final PropertyRepository propertyRepository;

    public SmartSearchService(PropertyRepository propertyRepository) {
        this.propertyRepository = propertyRepository;
    }

    public SmartSearchResponse search(String query) {

        if (query == null || query.isBlank()) {
            return new SmartSearchResponse(
                query,
                "Please enter a location or property to search.",
                List.of()
            );
        }

        String text = query.trim().toLowerCase(Locale.ROOT);

        Double maxPrice = null;
        String keyword = null;
        String location = text;

        // Budget detection: 80 lakh, 80 lakhs
        Matcher matcher = Pattern
            .compile("(\\d+(?:\\.\\d+)?)\\s*(lakh|lakhs)")
            .matcher(text);

        if (matcher.find()) {
            maxPrice = Double.parseDouble(matcher.group(1)) * 100000;

            location = (
                location.substring(0, matcher.start()) + " " +
                location.substring(matcher.end())
            ).trim();
        }

        // Property keyword detection
        String[] keywords = {
            "solar",
            "villa",
            "house",
            "home",
            "farm house",
            "apartment",
            "flat",
            "bungalow",
            "eco friendly"
        };

        for (String item : keywords) {
            if (location.contains(item)) {
                keyword = item;
                location = location.replace(item, "").trim();
                break;
            }
        }

        // Remove extra spaces
        location = location.replaceAll("\\s+", " ").trim();

        // Keep original search as location when no filter was extracted
        if (location.isBlank() && maxPrice == null && keyword == null) {
            location = text;
        }

        final String searchLocation = location;
        final Double budget = maxPrice;
        final String searchKeyword = keyword;

        // Get all properties from database
        List<Property> allProperties = propertyRepository.findAll();

        List<Property> results = allProperties.stream()

            // Location filter
            .filter(p -> searchLocation != null
                && !searchLocation.isBlank()
                && p.getLocation() != null
                && p.getLocation().toLowerCase(Locale.ROOT)
                    .contains(searchLocation))

            // Budget filter
            .filter(p -> budget == null
                || (p.getPrice() != null && p.getPrice() <= budget))

            // Property keyword filter
            .filter(p -> searchKeyword == null
                || (
                    safe(p.getTitle()) + " " +
                    safe(p.getType()) + " " +
                    safe(p.getDescription())
                ).toLowerCase(Locale.ROOT).contains(searchKeyword))

            .toList();

        String message;

        if (results.isEmpty()) {
            message = "Sorry, no matching properties found in this location.";
        } else {
            message = results.size() + " matching properties found.";
        }

        return new SmartSearchResponse(query, message, results);
    }

    // Handle null values safely
    private String safe(String value) {
        return value == null ? "" : value;
    }
}
