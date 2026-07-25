package com.sushama.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.sushama.entities.Parent;
import com.sushama.entities.SpecialChild;

@Repository
public interface SpecialChildRepository extends JpaRepository<SpecialChild, Long>
{
    List<SpecialChild> findByParent(Parent parent);
}