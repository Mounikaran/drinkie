import Joi from "joi";

/**
 * Validation middleware factory
 */
const validate = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const errorMessages = error.details.map((detail) => detail.message);
      return res.status(400).json({
        error: "Validation Error",
        messages: errorMessages,
      });
    }

    req.body = value;
    next();
  };
};

// Auth schemas
const signupSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
  name: Joi.string().min(2).max(100).optional(),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

const verifyEmailSchema = Joi.object({
  email: Joi.string().email().required(),
  code: Joi.string()
    .length(6)
    .pattern(/^[0-9]+$/)
    .required()
    .messages({
      "string.length": "Verification code must be 6 digits",
      "string.pattern.base": "Verification code must contain only numbers",
    }),
});

const resendVerificationCodeSchema = Joi.object({
  email: Joi.string().email().required(),
});

// User schemas
const updateSettingsSchema = Joi.object({
  hydrationGoal: Joi.number().min(500).max(10000).optional(),
  preferences: Joi.object({
    reminderTone: Joi.string()
      .valid("cute", "friendly", "encouraging", "strict")
      .optional(),
    notificationEnabled: Joi.boolean().optional(),
    notificationMethod: Joi.string().valid("sms", "push", "email").optional(),
    timezone: Joi.string().optional(),
  }).optional(),
  name: Joi.string().min(2).max(100).optional(),
});

// Water log schemas
const waterLogSchema = Joi.object({
  amount: Joi.number().min(1).max(5000).required(),
  unit: Joi.string().valid("ml", "oz").default("ml"),
  note: Joi.string().max(200).optional(),
});

// Reminder schemas
const createReminderSchema = Joi.object({
  type: Joi.string().valid("hydration", "wellness", "custom").required(),
  schedule: Joi.object({
    times: Joi.array()
      .items(Joi.string().pattern(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/))
      .required(),
    days: Joi.array()
      .items(
        Joi.string().valid("mon", "tue", "wed", "thu", "fri", "sat", "sun")
      )
      .optional(),
    frequency: Joi.string()
      .valid("daily", "weekdays", "weekends", "custom")
      .default("daily"),
  }).required(),
  message: Joi.string().max(500).optional(),
  active: Joi.boolean().default(true),
});

// AI schemas
const generateMessageSchema = Joi.object({
  tone: Joi.string()
    .valid("cute", "friendly", "encouraging", "strict")
    .default("friendly"),
  messageType: Joi.string()
    .valid("reminder", "motivational", "summary")
    .default("reminder"),
});

export {
  validate,
  signupSchema,
  loginSchema,
  verifyEmailSchema,
  resendVerificationCodeSchema,
  updateSettingsSchema,
  waterLogSchema,
  createReminderSchema,
  generateMessageSchema,
};
