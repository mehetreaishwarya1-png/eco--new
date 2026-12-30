
package com.ecohome.eco_friendly_home.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.ecohome.eco_friendly_home.entity.User;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    // Find user by email
    Optional<User> findByEmail(String email);

    // Check email already registered
    boolean existsByEmail(String email);

    // Find only verified user
    Optional<User> findByEmailAndEmailVerifiedTrue(String email);

}
