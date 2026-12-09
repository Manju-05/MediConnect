package com.mediconnect.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.core.type.TypeReference;
import com.mediconnect.util.JsonUtil;
import jakarta.persistence.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Entity
@Table(name = "doctors")
public class Doctor {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @JsonProperty("_id")
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, unique = true)
    private String email;

    @JsonIgnore
    @Column(nullable = false)
    private String password;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String image;

    @Column(nullable = false)
    private String speciality;

    @Column(nullable = false)
    private String degree;

    @Column(nullable = false)
    private String experience;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String about;

    private boolean available = true;

    @Column(nullable = false)
    private Integer fees;

    @JsonIgnore
    @Column(columnDefinition = "TEXT")
    private String slotsBookedJson = "{}";

    @JsonIgnore
    @Column(nullable = false, columnDefinition = "TEXT")
    private String addressJson = "{\"line1\":\"\",\"line2\":\"\"}";

    @Column(nullable = false)
    private Long date;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }

    public String getImage() { return image; }
    public void setImage(String image) { this.image = image; }

    public String getSpeciality() { return speciality; }
    public void setSpeciality(String speciality) { this.speciality = speciality; }

    public String getDegree() { return degree; }
    public void setDegree(String degree) { this.degree = degree; }

    public String getExperience() { return experience; }
    public void setExperience(String experience) { this.experience = experience; }

    public String getAbout() { return about; }
    public void setAbout(String about) { this.about = about; }

    public boolean isAvailable() { return available; }
    public void setAvailable(boolean available) { this.available = available; }

    public Integer getFees() { return fees; }
    public void setFees(Integer fees) { this.fees = fees; }

    public String getSlotsBookedJson() { return slotsBookedJson; }
    public void setSlotsBookedJson(String slotsBookedJson) { this.slotsBookedJson = slotsBookedJson; }

    @JsonProperty("slots_booked")
    public Map<String, List<String>> getSlotsBooked() {
        return JsonUtil.fromJson(slotsBookedJson, new TypeReference<>() {}, new HashMap<>());
    }

    public String getAddressJson() { return addressJson; }
    public void setAddressJson(String addressJson) { this.addressJson = addressJson; }

    @JsonProperty("address")
    public Map<String, Object> getAddress() {
        return JsonUtil.toMap(addressJson);
    }

    public Long getDate() { return date; }
    public void setDate(Long date) { this.date = date; }
}
