package com.sushama.configurations;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import com.sushama.jwt.JWTTokenValidator;

@Configuration
@EnableWebSecurity
public class SecurityConfiguration {

    @Autowired
    JWTTokenValidator jwtTokenValidator;

    @Bean
    PasswordEncoder myPasswordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(
            AuthenticationConfiguration configuration) throws Exception {

        return configuration.getAuthenticationManager();
    }

    @Bean
    SecurityFilterChain securityFilterChain(HttpSecurity httpSecurity)
            throws Exception {

        httpSecurity
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
                .csrf(csrf -> csrf.disable())

                .authorizeHttpRequests(request -> request

                        .requestMatchers("/api/v1/register").permitAll()
                        .requestMatchers("/api/v1/login").permitAll()

                        .requestMatchers("/api/v1/admin/**")
                        .hasAuthority("ADMIN")

                        .requestMatchers("/api/v1/parent/**")
                        .hasAuthority("PARENT")
                        
                        //.requestMatchers("/api/v1/parent/**").permitAll()

                        .requestMatchers("/api/v1/therapist/**")
                        .hasAuthority("THERAPIST")
                        
                        .requestMatchers("/api/v1/users").permitAll()
                        .requestMatchers("/api/v1/child/save/**",
		                                "/api/v1/child/update/**",
		                                "/api/v1/child/delete/**")
			            .hasAuthority("PARENT")
			
			            .requestMatchers("/api/v1/child/view/**",
			                            "/api/v1/child/get/**")
			            .hasAnyAuthority("PARENT", "THERAPIST")
			            
			            .requestMatchers("/api/v1/assessment/add/**")
			            .hasAuthority("THERAPIST")

			            .requestMatchers("/api/v1/assessment/update/**")
			            .hasAuthority("THERAPIST")

			            .requestMatchers("/api/v1/assessment/delete/**")
			            .hasAuthority("THERAPIST")

			            .requestMatchers("/api/v1/assessment/view/**")
			            .hasAnyAuthority("PARENT", "THERAPIST")

			            .requestMatchers("/api/v1/assessment/get/**")
			            .hasAnyAuthority("PARENT", "THERAPIST")
			            
			            .requestMatchers("/api/v1/therapy-session/**")
			            .hasAuthority("THERAPIST")
                        .anyRequest()
                        .authenticated())

                		.sessionManagement(session -> session
                        .sessionCreationPolicy(SessionCreationPolicy.STATELESS));

        httpSecurity.addFilterBefore(jwtTokenValidator, UsernamePasswordAuthenticationFilter.class);

        return httpSecurity.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() 
    {
        CorsConfiguration config = new CorsConfiguration();

        config.setAllowedOrigins(List.of("http://localhost:3000"));
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"));
        config.setAllowedHeaders(List.of("*"));
        config.setExposedHeaders(List.of("*"));
        config.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);

        return source;
    }
}
