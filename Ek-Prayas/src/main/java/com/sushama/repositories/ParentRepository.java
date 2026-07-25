package com.sushama.repositories;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.sushama.entities.Parent;
import com.sushama.entities.User;

@Repository
public interface ParentRepository extends JpaRepository<Parent, Long>
{
    Optional<Parent> findByUser(User user);

    boolean existsByEmail(String email);

    boolean existsByPhone(String phone);

    boolean existsByEmailAndIdNot(String email, long id);

    boolean existsByPhoneAndIdNot(String phone, long id);
}