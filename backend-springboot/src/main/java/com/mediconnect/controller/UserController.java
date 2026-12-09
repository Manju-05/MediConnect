package com.mediconnect.controller;

import com.mediconnect.entity.Appointment;
import com.mediconnect.entity.Doctor;
import com.mediconnect.entity.User;
import com.mediconnect.repository.AppointmentRepository;
import com.mediconnect.repository.DoctorRepository;
import com.mediconnect.repository.UserRepository;
import com.mediconnect.util.AuthHelper;
import com.mediconnect.util.JsonUtil;
import com.mediconnect.util.JwtUtil;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/user")
public class UserController {

    private final UserRepository userRepository;
    private final DoctorRepository doctorRepository;
    private final AppointmentRepository appointmentRepository;
    private final BCryptPasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final AuthHelper authHelper;

    public UserController(
            UserRepository userRepository,
            DoctorRepository doctorRepository,
            AppointmentRepository appointmentRepository,
            BCryptPasswordEncoder passwordEncoder,
            JwtUtil jwtUtil,
            AuthHelper authHelper
    ) {
        this.userRepository = userRepository;
        this.doctorRepository = doctorRepository;
        this.appointmentRepository = appointmentRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
        this.authHelper = authHelper;
    }

    @PostMapping("/register")
    public Map<String, Object> registerUser(@RequestBody Map<String, String> body) {
        String name = body.get("name");
        String email = body.get("email");
        String password = body.get("password");

        if (name == null || name.isBlank() || email == null || email.isBlank() || password == null || password.isBlank()) {
            return Map.of("success", false, "message", "Missing Details");
        }

        String normalizedEmail = email.trim().toLowerCase();
        if (!normalizedEmail.contains("@") || !normalizedEmail.contains(".")) {
            return Map.of("success", false, "message", "Please enter a valid email");
        }

        if (userRepository.findByEmail(normalizedEmail).isPresent()) {
            return Map.of("success", false, "message", "An account with this email already exists");
        }

        if (password.length() < 8) {
            return Map.of("success", false, "message", "Password must be at least 8 characters long");
        }

        User user = new User();
        user.setName(name.trim());
        user.setEmail(normalizedEmail);
        user.setPassword(passwordEncoder.encode(password));
        User saved = userRepository.save(user);

        String token = jwtUtil.generateToken(String.valueOf(saved.getId()), "USER");
        return Map.of("success", true, "token", token);
    }

    @PostMapping("/login")
    public Map<String, Object> loginUser(@RequestBody Map<String, String> body) {
        String email = body.get("email");
        String password = body.get("password");

        if (email == null || email.isBlank() || password == null || password.isBlank()) {
            return Map.of("success", false, "message", "Please enter email and password");
        }

        String normalizedEmail = email.trim().toLowerCase();
        Optional<User> userOpt = userRepository.findByEmail(normalizedEmail);
        if (userOpt.isEmpty()) {
            return Map.of("success", false, "message", "User does not exist");
        }

        User user = userOpt.get();
        if (!passwordEncoder.matches(password, user.getPassword())) {
            return Map.of("success", false, "message", "Invalid credentials");
        }

        String token = jwtUtil.generateToken(String.valueOf(user.getId()), "USER");
        return Map.of("success", true, "token", token);
    }

    @GetMapping("/get-profile")
    public Map<String, Object> getProfile(@RequestHeader(value = "token", required = false) String token) {
        Long userId = authHelper.getUserIdFromToken(token);
        if (userId == null) {
            return Map.of("success", false, "message", "Not Authorized Login Again");
        }

        return userRepository.findById(userId)
                .<Map<String, Object>>map(user -> Map.of("success", true, "userData", user))
                .orElseGet(() -> Map.of("success", false, "message", "User profile not found"));
    }

    @PostMapping("/update-profile")
    public Map<String, Object> updateProfile(
            @RequestHeader(value = "token", required = false) String token,
            @RequestBody Map<String, Object> body
    ) {
        Long userId = authHelper.getUserIdFromToken(token);
        if (userId == null) {
            return Map.of("success", false, "message", "Not Authorized Login Again");
        }

        String name = (String) body.get("name");
        String phone = (String) body.get("phone");
        String dob = (String) body.get("dob");
        String gender = (String) body.get("gender");

        if (name == null || phone == null || dob == null || gender == null) {
            return Map.of("success", false, "message", "Please fill in all required profile fields");
        }

        Optional<User> userOpt = userRepository.findById(userId);
        if (userOpt.isEmpty()) {
            return Map.of("success", false, "message", "User not found");
        }

        User user = userOpt.get();
        user.setName(name);
        user.setPhone(phone);
        user.setDob(dob);
        user.setGender(gender);

        Object addressObj = body.get("address");
        if (addressObj instanceof String addressStr) {
            user.setAddressJson(addressStr);
        } else if (addressObj != null) {
            user.setAddressJson(JsonUtil.toJson(addressObj));
        }

        userRepository.save(user);
        return Map.of("success", true, "message", "Profile Updated");
    }

    @PostMapping("/book-appointment")
    public Map<String, Object> bookAppointment(
            @RequestHeader(value = "token", required = false) String token,
            @RequestBody Map<String, Object> body
    ) {
        Long userId = authHelper.getUserIdFromToken(token);
        if (userId == null) {
            return Map.of("success", false, "message", "Not Authorized Login Again");
        }

        String docIdStr = body.get("docId") != null ? String.valueOf(body.get("docId")) : null;
        String slotDate = (String) body.get("slotDate");
        String slotTime = (String) body.get("slotTime");

        if (docIdStr == null || slotDate == null || slotTime == null) {
            return Map.of("success", false, "message", "Missing appointment details");
        }

        Optional<Doctor> docOpt = doctorRepository.findById(Long.parseLong(docIdStr));
        if (docOpt.isEmpty()) {
            return Map.of("success", false, "message", "Doctor not found");
        }

        Doctor doc = docOpt.get();
        if (!doc.isAvailable()) {
            return Map.of("success", false, "message", "Doctor is currently not available for bookings");
        }

        Map<String, List<String>> slotsBooked = doc.getSlotsBooked();
        List<String> daySlots = slotsBooked.getOrDefault(slotDate, new ArrayList<>());
        if (daySlots.contains(slotTime)) {
            return Map.of("success", false, "message", "Selected slot is already booked. Please choose another time.");
        }
        daySlots.add(slotTime);
        slotsBooked.put(slotDate, daySlots);

        Optional<User> userOpt = userRepository.findById(userId);
        if (userOpt.isEmpty()) {
            return Map.of("success", false, "message", "User not found");
        }
        User user = userOpt.get();

        Appointment appointment = new Appointment();
        appointment.setUserId(String.valueOf(userId));
        appointment.setDocId(docIdStr);
        appointment.setSlotDate(slotDate);
        appointment.setSlotTime(slotTime);
        appointment.setAmount(doc.getFees());
        appointment.setDate(System.currentTimeMillis());
        appointment.setUserDataJson(JsonUtil.toJson(user));

        Map<String, Object> docSnapshot = new HashMap<>();
        docSnapshot.put("_id", doc.getId());
        docSnapshot.put("name", doc.getName());
        docSnapshot.put("image", doc.getImage());
        docSnapshot.put("speciality", doc.getSpeciality());
        docSnapshot.put("degree", doc.getDegree());
        docSnapshot.put("experience", doc.getExperience());
        docSnapshot.put("fees", doc.getFees());
        docSnapshot.put("address", doc.getAddress());
        appointment.setDocDataJson(JsonUtil.toJson(docSnapshot));

        appointmentRepository.save(appointment);

        doc.setSlotsBookedJson(JsonUtil.toJson(slotsBooked));
        doctorRepository.save(doc);

        return Map.of("success", true, "message", "Appointment Booked Successfully");
    }

    @GetMapping("/appointments")
    public Map<String, Object> listAppointments(@RequestHeader(value = "token", required = false) String token) {
        Long userId = authHelper.getUserIdFromToken(token);
        if (userId == null) {
            return Map.of("success", false, "message", "Not Authorized Login Again");
        }

        List<Appointment> appointments = appointmentRepository.findByUserId(String.valueOf(userId));
        return Map.of("success", true, "appointments", appointments);
    }

    @PostMapping("/cancel-appointment")
    public Map<String, Object> cancelAppointment(
            @RequestHeader(value = "token", required = false) String token,
            @RequestBody Map<String, Object> body
    ) {
        Long userId = authHelper.getUserIdFromToken(token);
        if (userId == null) {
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
        if (!appointment.getUserId().equals(String.valueOf(userId))) {
            return Map.of("success", false, "message", "Unauthorized action");
        }

        appointment.setCancelled(true);
        appointmentRepository.save(appointment);

        // Release the booked slot on the doctor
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
}
