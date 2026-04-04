package com.cafe.management.dto;

import java.util.Map;

public class AdminDashboardStatsDTO {

    private long totalUsers;
    private long pendingUsers;
    private long approvedUsers;
    private long rejectedUsers;
    private Map<String, Long> roleDistribution;

    // ✅ REQUIRED: No-args constructor
    public AdminDashboardStatsDTO() {
    }

    // getters & setters
    public long getTotalUsers() {
        return totalUsers;
    }

    public void setTotalUsers(long totalUsers) {
        this.totalUsers = totalUsers;
    }

    public long getPendingUsers() {
        return pendingUsers;
    }

    public void setPendingUsers(long pendingUsers) {
        this.pendingUsers = pendingUsers;
    }

    public long getApprovedUsers() {
        return approvedUsers;
    }

    public void setApprovedUsers(long approvedUsers) {
        this.approvedUsers = approvedUsers;
    }

    public long getRejectedUsers() {
        return rejectedUsers;
    }

    public void setRejectedUsers(long rejectedUsers) {
        this.rejectedUsers = rejectedUsers;
    }

    public Map<String, Long> getRoleDistribution() {
        return roleDistribution;
    }

    public void setRoleDistribution(Map<String, Long> roleDistribution) {
        this.roleDistribution = roleDistribution;
    }
}