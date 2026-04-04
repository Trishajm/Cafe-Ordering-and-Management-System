package com.cafe.management.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.List;
import lombok.Getter;
import lombok.Setter;
@Getter
@Setter

@Entity
@Table(name = "orders")
@JsonIgnoreProperties({"customer","cafe"})
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @JsonIgnore
    @ManyToOne
    private User customer;

    @JsonIgnore
    @ManyToOne
    private Cafe cafe;

    @ManyToOne
    private CafeTable table;

    private String orderType; // DINE_IN / TAKEAWAY

    private Double totalAmount;

    private String paymentMethod;

    private String paymentStatus;

    private String orderStatus;

    private String status;

    private LocalDateTime createdAt;



    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL)
    private List<OrderItem> items;

    // getters setters
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public void setOrderStatus(String orderStatus) {
        this.orderStatus = orderStatus;
    }

    public void setPaymentStatus(String paymentStatus) {
        this.paymentStatus = paymentStatus;
    }

    public void setTotalAmount(Double totalAmount) {
        this.totalAmount = totalAmount;
    }

    public void setPaymentMethod(String paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public void setOrderType(String orderType) {
        this.orderType = orderType;
    }

    public void setCafe(Cafe cafe) {
        this.cafe = cafe;
    }

    public void setCustomer(User customer) {
        this.customer = customer;
    }

    public void setstatus(String status) { this.status=status; }


}