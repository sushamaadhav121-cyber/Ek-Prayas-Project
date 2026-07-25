package com.sushama.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.sushama.entities.Activity;

@Repository
public interface ActivityRepository extends JpaRepository<Activity, Long>
{

}