package com.sushama.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.sushama.dto.SpecialChildDTO;
import com.sushama.services.SpecialChildService;

@RestController
@RequestMapping("/api/v1/child")
@CrossOrigin(origins = "http://localhost:3000")
public class SpecialChildController {
	
	//save child
    @Autowired
    SpecialChildService specialChildService;

    @PostMapping("/save/{userId}")
    public ResponseEntity<?> saveChild(@PathVariable Long userId,
                                       @RequestBody SpecialChildDTO childDTO) {

        return specialChildService.saveChild(userId, childDTO);
    }
    
    //View Child (Read)
    @GetMapping("/view/{userId}")
    public ResponseEntity<?> viewChildren(@PathVariable Long userId)
    {
        return specialChildService.viewChildren(userId);
    }
    
    
    //Update Method
    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateChild(
            @PathVariable Long id,
            @RequestBody SpecialChildDTO childDTO)
    {
        return specialChildService.updateChild(id, childDTO);
    }
    
    @GetMapping("/get/{id}")
    public ResponseEntity<?> getChildById(@PathVariable Long id)
    {
        return specialChildService.getChildById(id);
    }
    
    //delete method
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteChild(@PathVariable Long id)
    {
        return specialChildService.deleteChild(id);
    }
    
    @GetMapping("/all")
    public ResponseEntity<?> viewAllChildren()
    {
        return specialChildService.viewAllChildren();
    }
}