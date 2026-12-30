
package com.ecohome.eco_friendly_home.dto;

import java.util.List;

import com.ecohome.eco_friendly_home.entity.Property;

public class SmartSearchResponse {

    private String query;

    private String message;

    private List<Property> properties;

    public SmartSearchResponse() {
    }

    public SmartSearchResponse(
            String query,
            String message,
            List<Property> properties) {

        this.query = query;
        this.message = message;
        this.properties = properties;
    }

    public String getQuery() {
        return query;
    }

    public void setQuery(String query) {
        this.query = query;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public List<Property> getProperties() {
        return properties;
    }

    public void setProperties(List<Property> properties) {
        this.properties = properties;
    }
}
