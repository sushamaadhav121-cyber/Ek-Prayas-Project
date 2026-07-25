package com.sushama.services;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.sushama.dto.ParentDTO;
import com.sushama.entities.Parent;
import com.sushama.entities.User;
import com.sushama.repositories.ParentRepository;
import com.sushama.repositories.UserRepository;
import com.sushama.response_wrapper.UniversalResponse;

@Service
public class ParentService {

    @Autowired
    ParentRepository parentRepository;

    @Autowired
    UserRepository userRepository;

    @Autowired
    UniversalResponse response;

    public ResponseEntity<?> saveProfile(Long userId, ParentDTO parentDTO) {

        Optional<User> optionalUser = userRepository.findById(userId);

        if (optionalUser.isEmpty()) {
            return response.send("User Not Found", null, HttpStatus.NOT_FOUND);
        }

        User user = optionalUser.get();

        Parent parent;

        Optional<Parent> optionalParent = parentRepository.findByUser(user);

        if(optionalParent.isPresent()){

            parent = optionalParent.get();   // Existing profile update

        }else{

            parent = new Parent();           // First time save
            parent.setUser(user);

        }

        parent.setFullName(parentDTO.getFullName());
        parent.setEmail(parentDTO.getEmail());
        parent.setPhone(parentDTO.getPhone());
        parent.setAddress(parentDTO.getAddress());

        parentRepository.save(parent);

        return response.send("Profile Saved Successfully", parent, HttpStatus.OK);
    }
}