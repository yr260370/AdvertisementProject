package com.example.demo.Entities;

import java.time.LocalDate;

import org.hibernate.annotations.CreationTimestamp;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter
@Table
public class Advertisment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @CreationTimestamp
    private LocalDate createdAt;
    private int enters = 0;
    private int numOfArea; // מס אזור הפרסום
    private String email; // מייל הלקוח
    // private int numPackage; // מזהה חבילת הפרסום
    private boolean active = true; // מצב פרסום
    @Column(columnDefinition = "TEXT")
    private String imgUrl;

     @Column
    private String title;

    @ManyToOne
    @JoinColumn(name = "client_email", referencedColumnName = "email")
    private Client client;

    @ManyToOne
    @JoinColumn(name = "numPackage", referencedColumnName = "idPackage")
    private AdPackage adPackage;

}
