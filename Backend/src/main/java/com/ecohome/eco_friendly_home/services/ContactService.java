
package com.ecohome.eco_friendly_home.services;

import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.mail.MailException;
import org.springframework.stereotype.Service;

import com.ecohome.eco_friendly_home.entity.Contact;
import com.ecohome.eco_friendly_home.entity.User;
import com.ecohome.eco_friendly_home.repository.ContactRepository;
import com.ecohome.eco_friendly_home.repository.UserRepository;

@Service
public class ContactService {

    private static final Logger logger =
            LoggerFactory.getLogger(ContactService.class);

    private final ContactRepository contactRepository;
    private final UserRepository userRepository;
    private final EmailService emailService;

    public ContactService(
            ContactRepository contactRepository,
            UserRepository userRepository,
            EmailService emailService) {

        this.contactRepository = contactRepository;
        this.userRepository = userRepository;
        this.emailService = emailService;
    }

    // Save enquiry and send confirmation email
    public Contact saveContact(Contact contact, String email) {

        if (email != null && !email.isBlank()) {

            User user = userRepository.findByEmail(email)
                    .orElseThrow(() ->
                            new RuntimeException("User not found"));

            contact.setUser(user);

        } else {
            contact.setUser(null);
        }

        Contact savedContact = contactRepository.save(contact);

        try {
            emailService.sendEnquiryConfirmation(
                    savedContact.getEmail(),
                    savedContact.getName(),
                    savedContact.getPropertyName() != null
                            ? savedContact.getPropertyName()
                            : "Your property enquiry"
            );

        } catch (MailException e) {
            logger.error("Enquiry confirmation email failed", e);
        }

        return savedContact;
    }

    // Get all enquiries (Admin)
    public List<Contact> getAllContacts() {
        return contactRepository.findAll();
    }

    // Get logged-in user's enquiries
    public List<Contact> getMyEnquiries(String email) {
        return contactRepository.findByUserEmail(email);
    }

    // Update enquiry status and notify user
    public Contact updateStatus(Long id, String status) {

        if (!"Pending".equals(status) &&
                !"Contacted".equals(status)) {

            throw new RuntimeException("Invalid enquiry status");
        }

        Contact contact = contactRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Enquiry not found: " + id));

        boolean shouldSendEmail =
                "Contacted".equals(status) &&
                !"Contacted".equals(contact.getStatus());

        contact.setStatus(status);

        Contact updatedContact = contactRepository.save(contact);

        if (shouldSendEmail) {
            try {
                emailService.sendAdminContactEmail(
                        contact.getEmail(),
                        contact.getName(),
                        contact.getPropertyName() != null
                                ? contact.getPropertyName()
                                : "Your property enquiry",
                        "Our Admin team has reviewed your enquiry. "
                        + "We will contact you soon regarding your request."
                );

            } catch (MailException e) {
                logger.error("Admin contact email failed", e);
            }
        }

        return updatedContact;
    }

    // Delete enquiry
    public void deleteContact(Long id) {

        if (!contactRepository.existsById(id)) {
            throw new RuntimeException("Enquiry not found: " + id);
        }

        contactRepository.deleteById(id);
    }
}
