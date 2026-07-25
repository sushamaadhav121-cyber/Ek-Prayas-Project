package com.sushama.jwt;

import java.io.IOException;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import com.sushama.services.MyUserDetailsService;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class JWTTokenValidator extends OncePerRequestFilter
{
    @Autowired
    JWTTokenGenerator jwtTokenGenerator;

    @Autowired
    MyUserDetailsService myUserDetailsService;

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain)
            throws ServletException, IOException
    {
        String path = request.getServletPath();

        // Skip JWT validation for login and register APIs
        if (path.equals("/api/v1/login") ||
            path.equals("/api/v1/register"))
        {
            filterChain.doFilter(request, response);
            return;
        }

        final String header = request.getHeader("Authorization");

        String jwtToken = null;
        String username = null;
        String role = null;

        // Extract token from Authorization header
        if (header != null && header.startsWith("Bearer "))
        {
            jwtToken = header.substring(7);

            try
            {
                username = jwtTokenGenerator.extractUsername(jwtToken);
                role = jwtTokenGenerator.extractRole(jwtToken);
                
                //***new add this part****
                System.out.println("Header : " + header);
                System.out.println("Username : " + username);
                System.out.println("Role : " + role);
                
            }
            catch (Exception e)
            {
                System.out.println("Invalid Token : " + e.getMessage());
            }
        }

        // Authenticate user
        if (username != null &&
            SecurityContextHolder.getContext().getAuthentication() == null)
        {
        	
        	System.out.println("Token Valid"); //***new add this part****
        	
            UserDetails userDetails =
                    myUserDetailsService.loadUserByUsername(username);

            if (jwtTokenGenerator.validateToken(jwtToken, userDetails))
            {
                List<SimpleGrantedAuthority> authorities =
                        List.of(new SimpleGrantedAuthority(role));
                
                System.out.println("Authorities : " + authorities);  //***new add this part****

                UsernamePasswordAuthenticationToken authToken =
                        new UsernamePasswordAuthenticationToken(
                                userDetails,
                                null,
                                authorities);

                authToken.setDetails(
                        new WebAuthenticationDetailsSource()
                                .buildDetails(request));

                SecurityContextHolder.getContext()
                        .setAuthentication(authToken);
            }
            
          //***new add this part****
            else
            {
                System.out.println("Token Invalid");
            }
            
            
        }

        filterChain.doFilter(request, response);
    }
}
