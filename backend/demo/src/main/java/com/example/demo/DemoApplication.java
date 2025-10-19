package com.example.demo;

import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Autowired;
import com.example.demo.Entities.AdPackage;
import com.example.demo.Repositories.PackageRepository;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication
@ComponentScan("com.example.demo")
@EntityScan("com.example.demo")
@EnableJpaRepositories("com.example.demo")
public class DemoApplication {

	@Autowired
	private PackageRepository packageRepository;

	@PostConstruct
	public void initData() {
		if (packageRepository.count() == 0) {
			AdPackage package1 = new AdPackage();
			package1.setEnters(5);
			package1.setDays(2);
			packageRepository.save(package1);

			AdPackage package2 = new AdPackage();
			package2.setEnters(10);
			package2.setDays(7);
			packageRepository.save(package2);

			AdPackage package3 = new AdPackage();
			package3.setEnters(30);
			package3.setDays(14);
			packageRepository.save(package3);
			
			System.out.println("נוצרו 3 חבילות פרסום");
		}
	}


	public static void main(String[] args) {
		SpringApplication.run(DemoApplication.class, args);
	}

}
