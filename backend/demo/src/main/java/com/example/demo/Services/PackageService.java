package com.example.demo.Services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import com.example.demo.Entities.AdPackage;
import com.example.demo.Repositories.PackageRepository;

@Repository
public class PackageService {
    
    @Autowired
    private PackageRepository packageRepository;

    // מחזיר את כל החבילות
    public List<AdPackage> getAllPackages() {
        return packageRepository.findAll();
    }

    // שמירת חבילה חדשה
    public AdPackage savePackage(AdPackage adPackage) {
        return packageRepository.save(adPackage);
    }

    // חיפוש חבילה לפי ID
    public AdPackage getPackageById(int id) {
        return packageRepository.findById(id).orElse(null);
    }
}
