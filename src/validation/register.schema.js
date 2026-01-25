import { z } from "zod";

/**
 * Zod-схема регистрации
 */
export const registerSchema = z
  .object({
    email: z.string().email("Некорректный email").default(""),

    password: z
      .string()
      .min(6, "Минимум 6 символов")
      .default(""),

    confirmPassword: z
      .string()
      .min(6, "Минимум 6 символов")
      .default(""),

    recaptchaToken: z
      .string()
      .min(1, "Подтвердите reCAPTCHA")
      .default(""),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Пароли не совпадают",
  });
