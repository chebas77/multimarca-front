// Validaciones reutilizables para formularios
import React from 'react'

export const validators = {
  moduleName: (value) => {
    if (!value || value.trim().length === 0) {
      return 'El nombre es requerido'
    }
    if (value.length > 50) {
      return 'Máximo 50 caracteres'
    }
    const regex = /^[a-zA-Z0-9\s\-áéíóúñ]{1,50}$/
    if (!regex.test(value)) {
      return 'Solo letras, números, espacios y guiones'
    }
    return null
  },

  apiPath: (value) => {
    if (!value || value.trim().length === 0) {
      return 'El path es requerido'
    }
    const regex = /^\/api\/[a-z0-9\-\/{}]+$/
    if (!regex.test(value)) {
      return 'Debe empezar con /api/ y usar minúsculas. Ej: /api/usuarios o /api/usuarios/{id}'
    }
    return null
  },

  httpMethod: (value) => {
    const valid = ['GET', 'POST', 'PUT', 'DELETE', 'PATCH']
    if (!valid.includes(value)) {
      return 'Método HTTP inválido'
    }
    return null
  },

  description: (value) => {
    if (value && value.length > 200) {
      return 'Máximo 200 caracteres'
    }
    if (value && /<|>/.test(value)) {
      return 'No se permiten caracteres especiales peligrosos'
    }
    return null
  },

  slug: (value) => {
    if (!value || value.trim().length === 0) {
      return 'El slug es requerido'
    }
    const regex = /^[a-z0-9\-_]{1,50}$/
    if (!regex.test(value)) {
      return 'Solo minúsculas, números, guiones y guiones bajos'
    }
    return null
  },
}

// Hook para validación en tiempo real
export function useFormValidation(initialValues, validationRules) {
  const [values, setValues] = React.useState(initialValues)
  const [errors, setErrors] = React.useState({})
  const [touched, setTouched] = React.useState({})

  const validate = (name, value) => {
    if (validationRules[name]) {
      const error = validationRules[name](value)
      return error
    }
    return null
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))

    if (touched[name]) {
      const error = validate(name, value)
      setErrors((prev) => ({
        ...prev,
        [name]: error,
      }))
    }
  }

  const handleBlur = (e) => {
    const { name, value } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))

    const error = validate(name, value)
    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }))
  }

  const validateAll = () => {
    const newErrors = {}
    Object.keys(validationRules).forEach((field) => {
      const error = validate(field, values[field])
      if (error) {
        newErrors[field] = error
      }
    })
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  return {
    values,
    setValues,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateAll,
    isValid: Object.keys(errors).length === 0,
  }
}
