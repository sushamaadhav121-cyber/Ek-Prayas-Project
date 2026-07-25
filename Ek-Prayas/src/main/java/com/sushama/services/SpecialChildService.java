package com.sushama.services;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.sushama.dto.SpecialChildDTO;
import com.sushama.entities.Parent;
import com.sushama.entities.SpecialChild;
import com.sushama.entities.User;
import com.sushama.repositories.ParentRepository;
import com.sushama.repositories.SpecialChildRepository;
import com.sushama.repositories.UserRepository;
import com.sushama.response_wrapper.UniversalResponse;

@Service
public class SpecialChildService {

    @Autowired
    SpecialChildRepository specialChildRepository;

    @Autowired
    ParentRepository parentRepository;

    @Autowired
    UserRepository userRepository;

    @Autowired
    UniversalResponse response;

    // Save Child
    public ResponseEntity<?> saveChild(Long userId, SpecialChildDTO childDTO) {

        Optional<User> optionalUser = userRepository.findById(userId);

        if (optionalUser.isEmpty()) {
            return response.send("User Not Found", null, HttpStatus.NOT_FOUND);
        }

        User user = optionalUser.get();

        Optional<Parent> optionalParent = parentRepository.findByUser(user);

        if (optionalParent.isEmpty()) {
            return response.send("Parent Profile Not Found", null, HttpStatus.NOT_FOUND);
        }

        Parent parent = optionalParent.get();
        SpecialChild child = new SpecialChild();

        child.setChildName(childDTO.getChildName());
        child.setAge(childDTO.getAge());
        child.setGender(childDTO.getGender());
        child.setBirthDate(childDTO.getBirthDate());
        child.setDisabilityType(childDTO.getDisabilityType());
        child.setAddress(childDTO.getAddress());

        child.setParent(parent);
        SpecialChild savedChild = specialChildRepository.save(child);

        return response.send("Child Added Successfully", savedChild,HttpStatus.OK);
    }

    // View Children
    public ResponseEntity<?> viewChildren(Long userId) {

        Optional<User> optionalUser = userRepository.findById(userId);

        if (optionalUser.isEmpty()) {
            return response.send("User Not Found", null, HttpStatus.NOT_FOUND);
        }

        User user = optionalUser.get();
        Optional<Parent> optionalParent = parentRepository.findByUser(user);

        if (optionalParent.isEmpty()) {
            return response.send("Parent Profile Not Found", null, HttpStatus.NOT_FOUND);
        }

        Parent parent = optionalParent.get();
        List<SpecialChild> children = specialChildRepository.findByParent(parent);

        return response.send("Children List", children, HttpStatus.OK);
    }

    // Update Child
    public ResponseEntity<?> updateChild(Long id, SpecialChildDTO childDTO) {

        Optional<SpecialChild> optionalChild = specialChildRepository.findById(id);

        if (optionalChild.isEmpty()) {
            return response.send("Child Not Found", null, HttpStatus.NOT_FOUND);
        }

        SpecialChild child = optionalChild.get();

        child.setChildName(childDTO.getChildName());
        child.setAge(childDTO.getAge());
        child.setGender(childDTO.getGender());
        child.setBirthDate(childDTO.getBirthDate());
        child.setDisabilityType(childDTO.getDisabilityType());
        child.setAddress(childDTO.getAddress());

        SpecialChild updatedChild = specialChildRepository.save(child);

        return response.send("Child Updated Successfully", updatedChild, HttpStatus.OK);
    }
    
 // Get Child By Id
    public ResponseEntity<?> getChildById(Long id)
    {
        Optional<SpecialChild> optionalChild = specialChildRepository.findById(id);

        if(optionalChild.isEmpty())
        {
            return response.send("Child Not Found", null, HttpStatus.NOT_FOUND);
        }

        return response.send("Child Found", optionalChild.get(), HttpStatus.OK);
    }
    
 // Delete Child
    public ResponseEntity<?> deleteChild(Long id)
    {
        Optional<SpecialChild> optionalChild = specialChildRepository.findById(id);

        if(optionalChild.isEmpty())
        {
            return response.send("Child Not Found", null, HttpStatus.NOT_FOUND);
        }
        specialChildRepository.deleteById(id);

        return response.send("Child Deleted Successfully", null, HttpStatus.OK);
    }
    
    //All
    public ResponseEntity<?> viewAllChildren()
    {
        return response.send("All Children List", specialChildRepository.findAll(), HttpStatus.OK
        );
    }
}