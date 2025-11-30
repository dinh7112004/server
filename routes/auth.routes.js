// File: routes/auth.routes.js

const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth.controller");

// Các routes hiện có (Đăng ký, Đăng nhập)
router.post("/register", authController.register);
router.post("/verify-otp", authController.verifyOtp);
router.post("/login", authController.login);

// ⭐ HAI ROUTES MỚI CHO CHỨC NĂNG QUÊN MẬT KHẨU ⭐

// 1. Yêu cầu gửi OTP
router.post("/forgot-password/request-otp", authController.requestPasswordOtp); 

// 2. Đặt lại mật khẩu
router.post("/forgot-password/reset", authController.resetPassword); 

module.exports = router;