
package com.ecohome.eco_friendly_home.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HomeController {

    @GetMapping("/")
    public String home() {
        return "Eco-Friendly Home Backend is Running Successfully!";
    }
}
