import {
  CognitoIdentityProviderClient,
  SignUpCommand,
  InitiateAuthCommand,
  ConfirmSignUpCommand,
  ResendConfirmationCodeCommand,
} from "@aws-sdk/client-cognito-identity-provider";
import { v4 as uuidv4 } from "uuid";
import { TABLES, putItem, getItem, queryItems } from "../db/dynamodb.js";

const cognitoClient = new CognitoIdentityProviderClient({
  region: process.env.AWS_REGION || "ap-south-1",
});

const clientId = process.env.COGNITO_CLIENT_ID;

/**
 * Register a new user with Cognito and create profile in DynamoDB
 */
const signup = async ({ email, password, name }) => {
  try {
    // Sign up with Cognito
    const signUpCommand = new SignUpCommand({
      ClientId: clientId,
      Username: email,
      Password: password,
      UserAttributes: [
        { Name: "email", Value: email },
        { Name: "name", Value: name || "" },
      ],
    });

    const cognitoResponse = await cognitoClient.send(signUpCommand);
    const userId = cognitoResponse.UserSub;

    // Create user profile in DynamoDB
    const userProfile = {
      userId,
      email,
      name: name || "",
      hydrationGoal: 2000, // Default 2000ml
      preferences: {
        reminderTone: "friendly",
        notificationEnabled: true,
        notificationMethod: "push",
        timezone: "UTC",
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await putItem(TABLES.USERS, userProfile);

    return {
      userId,
      email,
      message:
        "User registered successfully. Please check your email for verification.",
    };
  } catch (error) {
    console.error("Signup error:", error);
    throw error;
  }
};

/**
 * Verify user email with confirmation code
 */
const verifyEmail = async ({ email, code }) => {
  try {
    const confirmCommand = new ConfirmSignUpCommand({
      ClientId: clientId,
      Username: email,
      ConfirmationCode: code,
    });

    await cognitoClient.send(confirmCommand);

    return {
      message: "Email verified successfully. You can now log in.",
    };
  } catch (error) {
    console.error("Verification error:", error);
    throw error;
  }
};

/**
 * Resend verification code to user's email
 */
const resendVerificationCode = async ({ email }) => {
  try {
    const resendCommand = new ResendConfirmationCodeCommand({
      ClientId: clientId,
      Username: email,
    });

    await cognitoClient.send(resendCommand);

    return {
      message:
        "Verification code resent successfully. Please check your email.",
    };
  } catch (error) {
    console.error("Resend verification code error:", error);
    throw error;
  }
};

/**
 * Authenticate user with Cognito
 */
const login = async ({ email, password }) => {
  try {
    console.log("Login request received:", { email, password }, { clientId });
    const authCommand = new InitiateAuthCommand({
      AuthFlow: "USER_PASSWORD_AUTH",
      ClientId: clientId,
      AuthParameters: {
        USERNAME: email,
        PASSWORD: password,
      },
    });

    const response = await cognitoClient.send(authCommand);

    return {
      accessToken: response.AuthenticationResult.AccessToken,
      idToken: response.AuthenticationResult.IdToken,
      refreshToken: response.AuthenticationResult.RefreshToken,
      expiresIn: response.AuthenticationResult.ExpiresIn,
    };
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
};

export { signup, verifyEmail, resendVerificationCode, login };
