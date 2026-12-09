package com.mediconnect.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.mediconnect.util.JsonUtil;
import jakarta.persistence.*;

import java.util.Map;

@Entity
@Table(name = "appointments")
public class Appointment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @JsonProperty("_id")
    private Long id;

    @Column(nullable = false)
    private String userId;

    @Column(nullable = false)
    private String docId;

    @Column(nullable = false)
    private String slotDate;

    @Column(nullable = false)
    private String slotTime;

    @JsonIgnore
    @Column(nullable = false, columnDefinition = "TEXT")
    private String userDataJson;

    @JsonIgnore
    @Column(nullable = false, columnDefinition = "TEXT")
    private String docDataJson;

    @Column(nullable = false)
    private Integer amount;

    @Column(nullable = false)
    private Long date;

    private boolean cancelled = false;
    private boolean payment = false;

    @JsonProperty("isCompleted")
    private boolean completed = false;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }

    public String getDocId() { return docId; }
    public void setDocId(String docId) { this.docId = docId; }

    public String getSlotDate() { return slotDate; }
    public void setSlotDate(String slotDate) { this.slotDate = slotDate; }

    public String getSlotTime() { return slotTime; }
    public void setSlotTime(String slotTime) { this.slotTime = slotTime; }

    public String getUserDataJson() { return userDataJson; }
    public void setUserDataJson(String userDataJson) { this.userDataJson = userDataJson; }

    @JsonProperty("userData")
    public Map<String, Object> getUserData() {
        return JsonUtil.toMap(userDataJson);
    }

    public String getDocDataJson() { return docDataJson; }
    public void setDocDataJson(String docDataJson) { this.docDataJson = docDataJson; }

    @JsonProperty("docData")
    public Map<String, Object> getDocData() {
        return JsonUtil.toMap(docDataJson);
    }

    public Integer getAmount() { return amount; }
    public void setAmount(Integer amount) { this.amount = amount; }

    public Long getDate() { return date; }
    public void setDate(Long date) { this.date = date; }

    public boolean isCancelled() { return cancelled; }
    public void setCancelled(boolean cancelled) { this.cancelled = cancelled; }

    public boolean isPayment() { return payment; }
    public void setPayment(boolean payment) { this.payment = payment; }

    public boolean isCompleted() { return completed; }
    public void setCompleted(boolean completed) { this.completed = completed; }
}
