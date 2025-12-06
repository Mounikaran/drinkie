const { 
  CognitoIdentityProviderClient, 
  SignUpCommand, 
  InitiateAuthCommand,
  ConfirmSignUpCommand
} = require('@aws-sdk/client-cognito-identity-provider');
const { v4: uuidv4 } = require('uuid');
const { TABLES, putItem, getItem, queryItems } = require('../db/dynamodb');

const cognitoClient = new CognitoIdentityProviderClient({
  region: process.env.AWS_REGION || 'us-east-1'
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
        { Name: 'email', Value: email },
        { Name: 'name', Value: name || '' }
      ]
    });

    const cognitoResponse = await cognitoClient.send(signUpCommand);
    const userId = cognitoResponse.UserSub;

    // Create user profile in DynamoDB
    const userProfile = {
      userId,
      email,
      name: name || '',
      hydrationGoal: 2000, // Default 2000ml
      preferences: {
        reminderTone: 'friendly',
        notificationEnabled: true,
        notificationMethod: 'push',
        timezone: 'UTC'
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    await putItem(TABLES.USERS, userProfile);

    return {
      userId,
      email,
      message: 'User registered successfully. Please check your email for verification.'
    };
  } catch (error) {
    console.error('Signup error:', error);
    throw error;
  }
};

/**
 * Authenticate user with Cognito
 */
const login = async ({ email, password }) => {
  try {
    const authCommand = new InitiateAuthCommand({
      AuthFlow: 'USER_PASSWORD_AUTH',
      ClientId: clientId,
      AuthParameters: {
        USERNAME: email,
        PASSWORD: password
      }
    });

    const response = await cognitoClient.send(authCommand);
    
    return {
      accessToken: response.AuthenticationResult.AccessToken,
      idToken: response.AuthenticationResult.IdToken,
      refreshToken: response.AuthenticationResult.RefreshToken,
      expiresIn: response.AuthenticationResult.ExpiresIn
    };
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
};

module.exports = {
  signup,
  login
};
