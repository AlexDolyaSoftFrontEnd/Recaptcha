/**
 * Адаптер Zod → Formik validate
 */
export const zodToFormikValidate = (schema) => (values) => {
    const result = schema.safeParse(values);
  
    if (result.success) return {};
  
    const errors = {};
  
    result.error.errors.forEach((err) => {
      const field = err.path[0];
      errors[field] = err.message;
    });
  
    return errors;
  };
  