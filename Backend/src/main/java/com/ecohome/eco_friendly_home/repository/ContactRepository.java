
package com.ecohome.eco_friendly_home.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.ecohome.eco_friendly_home.entity.Contact;

@Repository
public interface ContactRepository extends JpaRepository<Contact, Long> {

    // Find enquiries of a particular user
    List<Contact> findByUserEmail(String email);

}