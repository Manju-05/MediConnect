package com.mediconnect.controller;

import com.mediconnect.entity.Doctor;
import com.mediconnect.repository.DoctorRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/doctor")
public class DoctorController {

    private final DoctorRepository doctorRepository;

    public DoctorController(DoctorRepository doctorRepository) {
        this.doctorRepository = doctorRepository;
    }

    @GetMapping("/list")
    public Map<String, Object> doctorList() {
        List<Doctor> doctors = doctorRepository.findAll();
        return Map.of("success", true, "doctors", doctors);
    }
}
