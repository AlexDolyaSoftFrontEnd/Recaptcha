import { useFormik } from "formik";
import ReCAPTCHA from "react-google-recaptcha";
import api from "../../api/axios";
import { registerSchema } from "../../validation/register.schema";
import { zodToFormikValidate } from "../../utils/zodFormikAdapter";
import { getInitialValuesFromZod } from "../../utils/zodInitialValues";
import styles from "./RegisterForm.module.css";

/**
 * Форма регистрации (Formik + Zod)
 */
const RegisterForm = () => {
  const formik = useFormik({
    initialValues: getInitialValuesFromZod(registerSchema),
    validate: zodToFormikValidate(registerSchema),
    onSubmit: async (values, { setSubmitting, setStatus, resetForm }) => {
      try {
        await api.post("/auth/register", {
          email: values.email,
          password: values.password,
          recaptchaToken: values.recaptchaToken,
        });

        setStatus({ success: true });
        resetForm();
      } catch (err) {
        setStatus({
          error:
            err.response?.data?.message ||
            "Ошибка регистрации",
        });
      } finally {
        setSubmitting(false);
      }
    },
  });

  /**
   * Хелпер для классов инпутов (error-state)
   */
  const inputClass = (name) =>
    [
      styles["register-form__input"],
      formik.touched[name] && formik.errors[name]
        ? styles["register-form__input--error"]
        : "",
    ].join(" ");

  return (
    <form
      className={styles["register-form"]}
      onSubmit={formik.handleSubmit}
    >
      <h2 className={styles["register-form__title"]}>
        Регистрация
      </h2>

      {formik.status?.error && (
        <div className={styles["register-form__error"]}>
          {formik.status.error}
        </div>
      )}

      {formik.status?.success && (
        <div className={styles["register-form__success"]}>
          Регистрация успешна
        </div>
      )}

      <input
        type="email"
        name="email"
        placeholder="Email"
        className={inputClass("email")}
        {...formik.getFieldProps("email")}
      />
      {formik.touched.email && formik.errors.email && (
        <div className={styles["register-form__error"]}>
          {formik.errors.email}
        </div>
      )}

      <input
        type="password"
        name="password"
        placeholder="Пароль"
        className={inputClass("password")}
        {...formik.getFieldProps("password")}
      />
      {formik.touched.password &&
        formik.errors.password && (
          <div
            className={styles["register-form__error"]}
          >
            {formik.errors.password}
          </div>
        )}

      <input
        type="password"
        name="confirmPassword"
        placeholder="Повторите пароль"
        className={inputClass("confirmPassword")}
        {...formik.getFieldProps("confirmPassword")}
      />
      {formik.touched.confirmPassword &&
        formik.errors.confirmPassword && (
          <div
            className={styles["register-form__error"]}
          >
            {formik.errors.confirmPassword}
          </div>
        )}

      <div className={styles["register-form__captcha"]}>
        <ReCAPTCHA
          sitekey="YOUR_RECAPTCHA_SITE_KEY"
          onChange={(token) =>
            formik.setFieldValue("recaptchaToken", token)
          }
        />
        {formik.errors.recaptchaToken && (
          <div
            className={styles["register-form__error"]}
          >
            {formik.errors.recaptchaToken}
          </div>
        )}
      </div>

      <button
        type="submit"
        className={styles["register-form__button"]}
        disabled={formik.isSubmitting}
      >
        {formik.isSubmitting
          ? "Отправка..."
          : "Зарегистрироваться"}
      </button>
    </form>
  );
};

export default RegisterForm;
