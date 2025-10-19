package com.example.demo.Entities;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter
@Table

public class AdPackage {

    @Id
    @GeneratedValue (strategy = GenerationType.IDENTITY)
    private int idPackage;

    private int enters;
    private int days;
    
}
