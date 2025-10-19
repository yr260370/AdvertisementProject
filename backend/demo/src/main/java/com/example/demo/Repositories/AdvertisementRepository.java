package com.example.demo.Repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;

import com.example.demo.Entities.Advertisment;

public interface AdvertisementRepository extends CrudRepository<Advertisment, Long>{
    
    // פונקציה שמחזירה את הפרסומת הכי חדשה לאזור מסוים
    @Query("SELECT a FROM Advertisment a WHERE a.numOfArea = :numOfArea AND a.active = true ORDER BY a.createdAt DESC")
    Optional<Advertisment> findFirstActiveByNumOfAreaOrderByCreatedAtDesc(@Param("numOfArea") int numOfArea);
    
    // פונקציה למצוא את כל הפרסומות הפעילות באזור (לניקוי)
    List<Advertisment> findAllByNumOfAreaAndActive(int numOfArea, boolean active);
}