package com.example.demo.Controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;
import com.example.demo.Entities.AdPackage;
import com.example.demo.Services.PackageService;

@RestController
@RequestMapping("/api/packages")
public class PackageController {

    @Autowired
    private PackageService packageService;

    // קבלת כל החבילות
    @GetMapping
    public List<AdPackage> getAllPackages() {
        return packageService.getAllPackages();
    }

    // שמירת חבילה חדשה
    @PostMapping
    public AdPackage savePackage(@RequestBody AdPackage adPackage) {
        return packageService.savePackage(adPackage);
    }

    // קבלת חבילה לפי ID
    @GetMapping("/{id}")
    public AdPackage getPackage(@PathVariable int id) {
        return packageService.getPackageById(id);
    }
    
}
