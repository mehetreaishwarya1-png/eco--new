
package com.ecohome.eco_friendly_home.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.ecohome.eco_friendly_home.entity.Otp;

@Repository
public interface OtpRepository extends JpaRepository<Otp, Long> {

    // Email वरून OTP शोधण्यासाठी
    Optional<Otp> findByEmail(String email);

    // Email आधीपासून OTP table मध्ये आहे का ते तपासण्यासाठी
    boolean existsByEmail(String email);

    // Email नुसार OTP delete करण्यासाठी
    void deleteByEmail(String email);
}
