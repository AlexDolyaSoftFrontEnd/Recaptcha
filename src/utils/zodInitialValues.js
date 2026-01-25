/**
 * Получаем initialValues из Zod-схемы
 * Formik требует initialValues, но компонент о них не знает
 */
export const getInitialValuesFromZod = (schema) => {
    return schema.parse({});
  };
  