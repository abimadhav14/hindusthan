package com.example.demo.controller;

import com.example.demo.model.Attendance;
import com.example.demo.repository.AttendanceRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/attendance")
@CrossOrigin(origins = "*")
public class AttendanceController {

    @Autowired
    private AttendanceRepository repo;

    // SAVE DATA
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public Attendance saveAttendance(
            @RequestParam String rollNumber,
            @RequestParam String studentName,
            @RequestParam String name,
            @RequestParam String status,
            @RequestParam String faceImage,   // base64
            @RequestParam String signature) { // base64

        Attendance a = new Attendance();
        a.setRollNumber(rollNumber);
        a.setStudentName(studentName);
        a.setName(name);
        a.setStatus(status);
        a.setDate(LocalDate.now());

        // (optional) save faceImage & signature later
        return repo.save(a);
    }

    // VIEW DATA
    @GetMapping
    public List<Attendance> getAllAttendance() {
        return repo.findAll();
    }
}
