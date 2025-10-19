package com.example.demo.Controllers;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Entities.Client;
import com.example.demo.Services.ClientService;

@RestController
@RequestMapping("/api/clients")
public class ClientController {

    @Autowired
    private ClientService clientService;

    // הרשמה
    @PostMapping("/register")
    public Client register(@RequestBody Client client) {
        return clientService.saveClient(client);
    }
    
    // לוגין
    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody Client client) {
        boolean valid = clientService.validateClient(client.getEmail(), client.getPassword());
        Map<String, Object> response = new HashMap<>();
        response.put("success", valid);
        if (valid) 
            response.put("email", client.getEmail());
        return response;
    }

    // קבלת לקוח לפי אימייל
    @GetMapping("/{email}")
    public Client getClient(@PathVariable String email) {
        return clientService.GetClientByEmail(email).orElse(null);
    }

    // בדיקה אם לקוח קיים
    @GetMapping("/exists/{email}")
    public boolean exists(@PathVariable String email) {
        return clientService.existsByEmail(email);
    }
}
