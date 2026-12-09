package com.mediconnect.config;

import com.mediconnect.entity.Doctor;
import com.mediconnect.entity.User;
import com.mediconnect.repository.DoctorRepository;
import com.mediconnect.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private final DoctorRepository doctorRepository;
    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    public DataSeeder(
            DoctorRepository doctorRepository,
            UserRepository userRepository,
            BCryptPasswordEncoder passwordEncoder
    ) {
        this.doctorRepository = doctorRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (userRepository.count() == 0) {
            User demoPatient = new User();
            demoPatient.setName("Demo Patient");
            demoPatient.setEmail("patient@mediconnect.com");
            demoPatient.setPassword(passwordEncoder.encode("password123"));
            demoPatient.setPhone("9876543210");
            demoPatient.setGender("Male");
            demoPatient.setDob("1999-05-15");
            userRepository.save(demoPatient);
            System.out.println("Seeded demo patient (patient@mediconnect.com / password123).");
        }

        if (doctorRepository.count() > 0) {
            return;
        }

        String defaultHash = passwordEncoder.encode("doctor12345");
        long now = System.currentTimeMillis();

        List<Doctor> sampleDoctors = List.of(
                createDoctor("Dr. Richard James", "richard@mediconnect.com", defaultHash,
                        "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400",
                        "General physician", "MBBS", "4 Years", 500,
                        "Dr. James focuses on preventive medicine, early diagnosis, and comprehensive primary care.",
                        "{\"line1\":\"17th Cross, Richmond\",\"line2\":\"Circle, Ring Road, London\"}", now),
                createDoctor("Dr. Emily Larson", "emily@mediconnect.com", defaultHash,
                        "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400",
                        "Gynecologist", "MBBS, MD", "3 Years", 600,
                        "Dr. Larson provides compassionate women's healthcare and prenatal guidance.",
                        "{\"line1\":\"27th Cross, Richmond\",\"line2\":\"Circle, Ring Road, London\"}", now),
                createDoctor("Dr. Sarah Patel", "sarah@mediconnect.com", defaultHash,
                        "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400",
                        "Dermatologist", "MBBS, DDVL", "2 Years", 450,
                        "Dr. Patel specializes in clinical dermatology and skin wellness.",
                        "{\"line1\":\"37th Cross, Richmond\",\"line2\":\"Circle, Ring Road, London\"}", now),
                createDoctor("Dr. Christopher Lee", "chris@mediconnect.com", defaultHash,
                        "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400",
                        "Pediatricians", "MBBS, DCH", "5 Years", 550,
                        "Dr. Lee is dedicated to child health, immunizations, and developmental care.",
                        "{\"line1\":\"47th Cross, Richmond\",\"line2\":\"Circle, Ring Road, London\"}", now)
        );

        doctorRepository.saveAll(sampleDoctors);
        System.out.println("Seeded 4 sample doctors into MySQL.");
    }

    private Doctor createDoctor(
            String name, String email, String passwordHash, String image,
            String speciality, String degree, String experience, int fees,
            String about, String addressJson, long date
    ) {
        Doctor d = new Doctor();
        d.setName(name);
        d.setEmail(email);
        d.setPassword(passwordHash);
        d.setImage(image);
        d.setSpeciality(speciality);
        d.setDegree(degree);
        d.setExperience(experience);
        d.setFees(fees);
        d.setAbout(about);
        d.setAddressJson(addressJson);
        d.setDate(date);
        return d;
    }
}
