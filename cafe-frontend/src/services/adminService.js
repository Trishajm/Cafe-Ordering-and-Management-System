import api from "./api";

/**
 * Get dashboard statistics
 */
export const getDashboardStats = () => {
  return api.get("/api/admin/dashboard-stats");
};

/**
 * Get all users
 */
export const getAllUsers = () => {
  return api.get("/api/admin/users");
};

/**
 * Get pending users
 */
export const getPendingUsers = () => {
  return api.get("/api/admin/pending-users");
};

/**
 * Approve user
 */
export const approveUser = (userId) => {
  return api.put(`/api/admin/users/${userId}/approve`);
};

/**
 * Reject user
 */
export const rejectUser = (userId) => {
  return api.put(`/api/admin/users/${userId}/reject`);
};