package com.example.demo.Services;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.Entities.Client;
import com.example.demo.Repositories.ClientRepository;

@Service
public class ClientService {

    @Autowired
    private ClientRepository clientRepository;

    // בדיקת אימות משתמש (לוגין)
    public boolean validateClient(String email, String password) {
        Optional<Client> clientOpt = clientRepository.findById(email);
        if (clientOpt.isPresent()) {
            Client client = clientOpt.get();
            return client.getPassword().equals(password);
        }
        return false;
    }

    public Client saveClient(Client client) {
        return clientRepository.save(client);
    }

    // החזרת לקוח לפי אימייל
    public Optional<Client> GetClientByEmail(String email) {
        return clientRepository.findById(email);
    }

    public boolean existsByEmail(String email) {
        return clientRepository.existsById(email);
    }
}
