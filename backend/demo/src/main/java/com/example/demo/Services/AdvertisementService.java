package com.example.demo.Services;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.Entities.AdPackage;
import com.example.demo.Entities.Advertisment;
import com.example.demo.Entities.Client;
import com.example.demo.Repositories.AdvertisementRepository;
import com.example.demo.Repositories.ClientRepository;
import com.example.demo.Repositories.PackageRepository;

import jakarta.transaction.Transactional;

@Service
public class AdvertisementService {

    @Autowired
    private AdvertisementRepository advertisementRepository;
    @Autowired
    private ClientRepository clientRepository;
    @Autowired
    private PackageRepository packageRepository;

    // שמירת פרסומת חדשה
    public Advertisment saveAdvertisment(Advertisment advertisment) {
        String email = advertisment.getClient().getEmail();
        Client existingClient = clientRepository.findById(email)
                .orElseThrow(() -> new RuntimeException("Client not found with email: " + email));
        advertisment.setClient(existingClient);

        int packageId = advertisment.getAdPackage().getIdPackage();
        AdPackage existingPackage = packageRepository.findById(packageId)
                .orElseThrow(() -> new RuntimeException("Package not found with id: " + packageId));
        advertisment.setAdPackage(existingPackage);

        advertisment.setActive(true);
        advertisment.setEnters(0);

        return advertisementRepository.save(advertisment);
    }

    public Optional<Advertisment> getActiveAdForArea(int numOfArea) {
        Optional<Advertisment> adOpt = advertisementRepository
                .findFirstActiveByNumOfAreaOrderByCreatedAtDesc(numOfArea);

        if (adOpt.isEmpty()) {
            return Optional.empty();
        }

        Advertisment advertisment = adOpt.get();
        if (advertisment.getAdPackage() == null) {
            System.out.println("Warning: Ad package is null for ad ID: " + advertisment.getId());
            return Optional.empty();
        }

        AdPackage adPackage = advertisment.getAdPackage();

        LocalDate expiryDate = advertisment.getCreatedAt().plusDays(adPackage.getDays());
        if (expiryDate.isBefore(LocalDate.now())) {
            System.out.println("Ad expired by date: " + advertisment.getId());
            advertisment.setActive(false);
            advertisementRepository.save(advertisment);
            return Optional.empty();
        }

        if (advertisment.getEnters() >= adPackage.getEnters()) {
            System.out.println("Ad expired by enters: " + advertisment.getEnters() + "/" + adPackage.getEnters());
            advertisment.setActive(false);
            advertisementRepository.save(advertisment);
            return Optional.empty();
        }

        System.out.println("Returning active ad: ID=" + advertisment.getId() +
                ", Enters=" + advertisment.getEnters() + "/" + adPackage.getEnters());
        return Optional.of(advertisment);
    }

    @Transactional
    public Advertisment showAdvertisment(int numOfArea) {
        Optional<Advertisment> adOpt = advertisementRepository
                .findFirstActiveByNumOfAreaOrderByCreatedAtDesc(numOfArea);
        if (adOpt.isEmpty()) {
            System.out.println("No active ad found for area: " + numOfArea);
            return null;
        }

        Advertisment advertisment = adOpt.get();

        if (advertisment.getAdPackage() == null) {
            return null;
        }

        AdPackage adPackage = advertisment.getAdPackage();

        LocalDate expiryDate = advertisment.getCreatedAt().plusDays(adPackage.getDays());
        if (expiryDate.isBefore(LocalDate.now())) {
            advertisment.setActive(false);
            advertisementRepository.save(advertisment);
            return null;
        }

        if (advertisment.getEnters() >= adPackage.getEnters()) {
            advertisment.setActive(false);
            advertisementRepository.save(advertisment);
            return null;
        }

        int currentEnters = advertisment.getEnters();
        advertisment.setEnters(currentEnters + 1);

        System.out.println("Area " + numOfArea + ": " + currentEnters + " -> " + (currentEnters + 1) +
                " / " + adPackage.getEnters());

        if (advertisment.getEnters() >= adPackage.getEnters()) {
            advertisment.setActive(false);
            System.out.println("Ad reached limit - deactivating");
        }

        Advertisment saved = advertisementRepository.save(advertisment);
        return saved;
    }

    @Transactional
    public void incrementAllActiveAdsViews() {
        List<Advertisment> allAds = (List<Advertisment>) advertisementRepository.findAll();

        for (Advertisment ad : allAds) {
            if (!ad.isActive())
                continue;
            if (ad.getAdPackage() == null)
                continue;

            AdPackage pkg = ad.getAdPackage();

            LocalDate expiryDate = ad.getCreatedAt().plusDays(pkg.getDays());
            if (expiryDate.isBefore(LocalDate.now())) {
                ad.setActive(false);
                advertisementRepository.save(ad);
                continue;
            }

            int before = ad.getEnters();
            ad.setEnters(before + 1);

            System.out.println(
                    "Area " + ad.getNumOfArea() + ": " + before + " -> " + ad.getEnters() + "/" + pkg.getEnters());

            if (ad.getEnters() >= pkg.getEnters()) {
                ad.setActive(false);
                System.out.println("Ad reached limit");
            }

            advertisementRepository.save(ad);
        }
    }

}