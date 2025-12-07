import express from "express";
const router = express.Router();
import * as authService from "../services/auth.service.js";
import {
  validate,
  signupSchema,
  loginSchema,
  verifyEmailSchema,
  resendVerificationCodeSchema,
} from "../utils/validators.js";
import { authRateLimitMiddleware } from "../middlewares/rateLimit.middleware.js";

// POST /auth/signup
router.post(
  "/signup",
  authRateLimitMiddleware,
  validate(signupSchema),
  async (req, res) => {
    try {
      const { email, password, name } = req.body;
      const result = await authService.signup({ email, password, name });
      res.status(201).json(result);
    } catch (error) {
      console.error("Signup error:", error);

      if (error.name === "UsernameExistsException") {
        return res.status(409).json({
          error: "Conflict",
          message: "An account with this email already exists",
        });
      }

      res.status(500).json({
        error: "Registration Failed",
        message: error.message || "Failed to create account",
      });
    }
  }
);

// POST /auth/verify
router.post(
  "/verify",
  authRateLimitMiddleware,
  validate(verifyEmailSchema),
  async (req, res) => {
    try {
      const { email, code } = req.body;
      const result = await authService.verifyEmail({ email, code });
      res.json(result);
    } catch (error) {
      console.error("Verification error:", error);

      if (error.name === "CodeMismatchException") {
        return res.status(400).json({
          error: "Invalid Code",
          message: "The verification code you entered is incorrect",
        });
      }

      if (error.name === "ExpiredCodeException") {
        return res.status(400).json({
          error: "Expired Code",
          message:
            "The verification code has expired. Please request a new one",
        });
      }

      if (error.name === "NotAuthorizedException") {
        return res.status(400).json({
          error: "Already Verified",
          message: "This account has already been verified",
        });
      }

      res.status(500).json({
        error: "Verification Failed",
        message: error.message || "Failed to verify email",
      });
    }
  }
);

// POST /auth/resend-code
router.post(
  "/resend-code",
  authRateLimitMiddleware,
  validate(resendVerificationCodeSchema),
  async (req, res) => {
    try {
      const { email } = req.body;
      const result = await authService.resendVerificationCode({ email });
      res.json(result);
    } catch (error) {
      console.error("Resend verification code error:", error);

      if (error.name === "LimitExceededException") {
        return res.status(429).json({
          error: "Too Many Requests",
          message:
            "Too many verification code requests. Please try again later",
        });
      }

      if (error.name === "InvalidParameterException") {
        return res.status(400).json({
          error: "Invalid Request",
          message: "User is already verified or does not exist",
        });
      }

      res.status(500).json({
        error: "Resend Failed",
        message: error.message || "Failed to resend verification code",
      });
    }
  }
);

// POST /auth/login
router.post(
  "/login",
  authRateLimitMiddleware,
  validate(loginSchema),
  async (req, res) => {
    try {
      const { email, password } = req.body;
      const tokens = await authService.login({ email, password });
      res.json(tokens);
    } catch (error) {
      console.error("Login error:", error);

      if (error.name === "NotAuthorizedException") {
        return res.status(401).json({
          error: "Authentication Failed",
          message: "Invalid email or password",
        });
      }

      if (error.name === "UserNotConfirmedException") {
        return res.status(403).json({
          error: "Account Not Verified",
          message: "Please verify your email before logging in",
        });
      }

      res.status(500).json({
        error: "Login Failed",
        message: error.message || "Failed to authenticate",
      });
    }
  }
);

export default router;
