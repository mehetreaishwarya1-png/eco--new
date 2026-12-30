
package com.ecohome.eco_friendly_home.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.ecohome.eco_friendly_home.entity.Contact;
import com.ecohome.eco_friendly_home.services.ContactService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/contacts")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "http://localhost:5174"
})
public class ContactController {

    private final ContactService contactService;

    public ContactController(ContactService contactService) {
        this.contactService = contactService;
    }

    // Visitor or Logged-in User: Submit enquiry
    @PostMapping
    public ResponseEntity<Contact> saveContact(
            @Valid @RequestBody Contact contact,
            Authentication authentication) {

        String email = (authentication != null)
                ? authentication.getName()
                : null;

        Contact savedContact =
                contactService.saveContact(contact, email);

        return new ResponseEntity<>(
                savedContact,
                HttpStatus.CREATED
        );
    }

    // ADMIN: Get all enquiries
    @GetMapping
    public List<Contact> getAllContacts() {
        return contactService.getAllContacts();
    }

    // USER: Get own enquiries
    @GetMapping("/my-enquiries")
    public List<Contact> getMyEnquiries(
            Authentication authentication) {

        if (authentication == null) {
            throw new RuntimeException("Please login first");
        }

        return contactService.getMyEnquiries(
                authentication.getName()
        );
    }

    // ADMIN: Update enquiry status
    @PatchMapping("/{id}/status")
    public ResponseEntity<Contact> updateStatus(
            @PathVariable Long id,
            @RequestParam String status) {

        Contact updatedContact =
                contactService.updateStatus(id, status);

        return ResponseEntity.ok(updatedContact);
    }

    // ADMIN: Delete enquiry
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteContact(
            @PathVariable Long id) {

        contactService.deleteContact(id);

        return ResponseEntity.ok(
                "Enquiry deleted successfully"
        );
    }
}
