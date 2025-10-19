package com.example.demo.Controllers;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Entities.Advertisment;
import com.example.demo.Services.AdvertisementService;

@RestController
@RequestMapping("/api/ads")
public class AdvertisementController {

    @Autowired
    private AdvertisementService adService;

    // שמירת פרסומת חדשה
    @PostMapping
    public Advertisment postAd(@RequestBody Advertisment ad) {
        return adService.saveAdvertisment(ad);
    }

    // קבלת פרסומת פעילה לאזור מסוים
    @GetMapping("/{numOfArea}")
    public ResponseEntity<Advertisment> getActiveAd(@PathVariable int numOfArea) {
        Optional<Advertisment> adOpt = adService.getActiveAdForArea(numOfArea);
        return adOpt.map(ResponseEntity::ok)
                .orElse(ResponseEntity.noContent().build());
    }

    // הצגת פרסומת ועדכון כניסות
    @GetMapping("/show/{numOfArea}")
    public Advertisment showAd(@PathVariable int numOfArea) {
        return adService.showAdvertisment(numOfArea);
    }


    @PostMapping("/increment-all")
    public ResponseEntity<String> incrementAllViews() {
        adService.incrementAllActiveAdsViews();
        return ResponseEntity.ok("Updated");
    }




}
