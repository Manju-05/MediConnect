package com.mediconnect.controller;

import com.mediconnect.entity.Appointment;
import com.mediconnect.entity.Doctor;
import com.mediconnect.repository.AppointmentRepository;
import com.mediconnect.repository.DoctorRepository;
import com.mediconnect.repository.UserRepository;
import com.mediconnect.util.AuthHelper;
import com.mediconnect.util.JsonUtil;
import com.mediconnect.util.JwtUtil;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final DoctorRepository doctorRepository;
    private final UserRepository userRepository;
    private final AppointmentRepository appointmentRepository;
    private final BCryptPasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final AuthHelper authHelper;

    @Value("${app.admin.email}")
    private String adminEmail;

    @Value("${app.admin.password}")
    private String adminPassword;

    public AdminController(
            DoctorRepository doctorRepository,
            UserRepository userRepository,
            AppointmentRepository appointmentRepository,
            BCryptPasswordEncoder passwordEncoder,
            JwtUtil jwtUtil,
            AuthHelper authHelper
    ) {
        this.doctorRepository = doctorRepository;
        this.userRepository = userRepository;
        this.appointmentRepository = appointmentRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
        this.authHelper = authHelper;
    }

    @PostMapping("/login")
    public Map<String, Object> loginAdmin(@RequestBody Map<String, String> body) {
        String email = body.get("email");
        String password = body.get("password");

        if (adminEmail.equals(email) && adminPassword.equals(password)) {
            String token = jwtUtil.generateToken(adminEmail + adminPassword, "ADMIN");
            return Map.of("success", true, "token", token);
        }
        return Map.of("success", false, "message", "Invalid credentials");
    }

    @PostMapping("/add-doctor")
    public Map<String, Object> addDoctor(
            @RequestHeader(value = "atoken", required = false) String aToken,
            @RequestBody Map<String, Object> body
    ) {
        if (!authHelper.isAdminTokenValid(aToken)) {
            return Map.of("success", false, "message", "Not Authorized Login Again");
        }

        String name = (String) body.get("name");
        String email = (String) body.get("email");
        String password = (String) body.get("password");
        String speciality = (String) body.get("speciality");
        String degree = (String) body.get("degree");
        String experience = (String) body.get("experience");
        String about = (String) body.get("about");
        Object feesObj = body.get("fees");
        Object addressObj = body.get("address");
        String image = (String) body.get("image");

        if (name == null || email == null || password == null || speciality == null
                || degree == null || experience == null || about == null || feesObj == null || addressObj == null) {
            return Map.of("success", false, "message", "Missing Details");
        }

        String normalizedEmail = email.trim().toLowerCase();
        if (!normalizedEmail.contains("@") || !normalizedEmail.contains(".")) {
            return Map.of("success", false, "message", "Please enter a valid email");
        }

        if (doctorRepository.findByEmail(normalizedEmail).isPresent()) {
            return Map.of("success", false, "message", "A doctor with this email already exists in the system");
        }

        if (password.length() < 8) {
            return Map.of("success", false, "message", "Please enter a strong password (minimum 8 characters)");
        }

        Doctor doc = new Doctor();
        doc.setName(name.trim());
        doc.setEmail(normalizedEmail);
        doc.setPassword(passwordEncoder.encode(password));
        doc.setSpeciality(speciality);
        doc.setDegree(degree);
        doc.setExperience(experience);
        doc.setAbout(about);
        doc.setFees(Integer.parseInt(String.valueOf(feesObj)));
        doc.setImage(image != null && !image.isBlank()
                ? image.trim()
                : "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300");
        doc.setAddressJson(addressObj instanceof String s ? s : JsonUtil.toJson(addressObj));
        doc.setDate(System.currentTimeMillis());

        doctorRepository.save(doc);
        return Map.of("success", true, "message", "Doctor Added");
    }

    @GetMapping("/all-doctors")
    public Map<String, Object> allDoctors(@RequestHeader(value = "atoken", required = false) String aToken) {
        if (!authHelper.isAdminTokenValid(aToken)) {
            return Map.of("success", false, "message", "Not Authorized Login Again");
        }
        return Map.of("success", true, "doctors", doctorRepository.findAll());
    }

    @PostMapping("/change-availability")
    public Map<String, Object> changeAvailability(
            @RequestHeader(value = "atoken", required = false) String aToken,
            @RequestBody Map<String, Object> body
    ) {
        if (!authHelper.isAdminTokenValid(aToken)) {
            return Map.of("success", false, "message", "Not Authorized Login Again");
        }

        if (body.get("docId") == null) {
            return Map.of("success", false, "message", "Doctor ID missing");
        }

        Long docId = Long.parseLong(String.valueOf(body.get("docId")));
        Optional<Doctor> docOpt = doctorRepository.findById(docId);
        if (docOpt.isEmpty()) {
            return Map.of("success", false, "message", "Doctor not found");
        }

        Doctor doc = docOpt.get();
        doc.setAvailable(!doc.isAvailable());
        doctorRepository.save(doc);

        return Map.of("success", true, "message", "Availability changed successfully");
    }

    @GetMapping("/appointments")
    public Map<String, Object> appointmentsAdmin(@RequestHeader(value = "atoken", required = false) String aToken) {
        if (!authHelper.isAdminTokenValid(aToken)) {
            return Map.of("success", false, "message", "Not Authorized Login Again");
        }
        return Map.of("success", true, "appointments", appointmentRepository.findAll());
    }

    @PostMapping("/cancel-appointment")
    public Map<String, Object> cancelAppointment(
            @RequestHeader(value = "atoken", required = false) String aToken,
            @RequestBody Map<String, Object> body
    ) {
        if (!authHelper.isAdminTokenValid(aToken)) {
            return Map.of("success", false, "message", "Not Authorized Login Again");
        }

        if (body.get("appointmentId") == null) {
            return Map.of("success", false, "message", "Appointment ID required");
        }

        Long appointmentId = Long.parseLong(String.valueOf(body.get("appointmentId")));
        Optional<Appointment> appOpt = appointmentRepository.findById(appointmentId);
        if (appOpt.isEmpty()) {
            return Map.of("success", false, "message", "Appointment not found");
        }

        Appointment appointment = appOpt.get();
        appointment.setCancelled(true);
        appointmentRepository.save(appointment);

        // Release slot on doctor
        doctorRepository.findById(Long.parseLong(appointment.getDocId())).ifPresent(doc -> {
            Map<String, List<String>> slotsBooked = doc.getSlotsBooked();
            List<String> daySlots = slotsBooked.get(appointment.getSlotDate());
            if (daySlots != null) {
                daySlots.remove(appointment.getSlotTime());
                slotsBooked.put(appointment.getSlotDate(), daySlots);
                doc.setSlotsBookedJson(JsonUtil.toJson(slotsBooked));
                doctorRepository.save(doc);
            }
        });

        return Map.of("success", true, "message", "Appointment Cancelled");
    }

    @GetMapping("/dashboard")
    public Map<String, Object> adminDashboard(@RequestHeader(value = "atoken", required = false) String aToken) {
        if (!authHelper.isAdminTokenValid(aToken)) {
            return Map.of("success", false, "message", "Not Authorized Login Again");
        }

        List<Appointment> allAppointments = appointmentRepository.findAll();
        Collections.reverse(allAppointments);
        List<Appointment> latest = allAppointments.size() > 5 ? allAppointments.subList(0, 5) : allAppointments;

        Map<String, Object> dashData = new HashMap<>();
        dashData.put("doctors", doctorRepository.count());
        dashData.put("appointments", appointmentRepository.count());
        dashData.put("patients", userRepository.count());
        dashData.put("latestAppointments", latest);

        return Map.of("success", true, "dashData", dashData);
    }
}
