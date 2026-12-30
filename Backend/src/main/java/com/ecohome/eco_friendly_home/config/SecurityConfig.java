
package com.ecohome.eco_friendly_home.config;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;

import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import com.ecohome.eco_friendly_home.filter.JwtAuthenticationFilter;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    public SecurityConfig(JwtAuthenticationFilter jwtAuthenticationFilter) {
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http)
            throws Exception {

        http
            .cors(Customizer.withDefaults())
            .csrf(csrf -> csrf.disable())

            .sessionManagement(session ->
                session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            )

            .formLogin(form -> form.disable())
            .httpBasic(basic -> basic.disable())

            .authorizeHttpRequests(auth -> auth

                // Root URL
                .requestMatchers("/", "/error").permitAll()

                // OPTIONS requests
                .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()

                // Login and Register
                .requestMatchers("/api/auth/**").permitAll()

                // View properties - Everyone
                .requestMatchers(
                    HttpMethod.GET,
                    "/api/properties",
                    "/api/properties/**"
                ).permitAll()

                // View uploaded images - Everyone
                .requestMatchers(
                    HttpMethod.GET,
                    "/uploads/**"
                ).permitAll()

                // Upload image - ADMIN only
                .requestMatchers(
                    HttpMethod.POST,
                    "/api/properties/upload-image"
                ).hasRole("ADMIN")

                // Add property - ADMIN only
                .requestMatchers(
                    HttpMethod.POST,
                    "/api/properties"
                ).hasRole("ADMIN")

                // Update property - ADMIN only
                .requestMatchers(
                    HttpMethod.PUT,
                    "/api/properties/**"
                ).hasRole("ADMIN")

                // Delete property - ADMIN only
                .requestMatchers(
                    HttpMethod.DELETE,
                    "/api/properties/**"
                ).hasRole("ADMIN")

                // Submit enquiry - Visitor, USER and ADMIN
                .requestMatchers(
                    HttpMethod.POST,
                    "/api/contacts"
                ).permitAll()

                // My enquiries - Logged-in USER
                .requestMatchers(
                    HttpMethod.GET,
                    "/api/contacts/my-enquiries"
                ).hasAnyRole("USER", "ADMIN")

                // All enquiries - ADMIN only
                .requestMatchers(
                    HttpMethod.GET,
                    "/api/contacts"
                ).hasRole("ADMIN")

                // Update enquiry status - ADMIN only
                .requestMatchers(
                    HttpMethod.PATCH,
                    "/api/contacts/**"
                ).hasRole("ADMIN")

                // Delete enquiries - ADMIN only
                .requestMatchers(
                    HttpMethod.DELETE,
                    "/api/contacts/**"
                ).hasRole("ADMIN")

                // Other requests
                .anyRequest().authenticated()
            )

            .addFilterBefore(
                jwtAuthenticationFilter,
                UsernamePasswordAuthenticationFilter.class
            );

        return http.build();
    }

    // UserDetailsService
    @Bean
    public UserDetailsService userDetailsService() {

        return username -> {
            throw new UsernameNotFoundException(
                "JWT authentication is used"
            );
        };
    }

    // CORS Configuration
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration config = new CorsConfiguration();

        config.setAllowedOrigins(
            List.of(
                "http://localhost:5173",
                "http://localhost:5174"
            )
        );

        config.setAllowedMethods(
            List.of(
                "GET",
                "POST",
                "PUT",
                "PATCH",
                "DELETE",
                "OPTIONS"
            )
        );

        config.setAllowedHeaders(List.of("*"));
        config.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source =
            new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration("/**", config);

        return source;
    }
}
