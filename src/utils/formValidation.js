export const initialOrderForm = {
  name: '',
  email: '',
  phone: '',
  productId: '',
  comment: '',
  consent: false,
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_PATTERN = /^(\+7|8)[\s-]*\(?\d{3}\)?[\s-]*\d{3}[\s-]*\d{2}[\s-]*\d{2}$/
const NAME_PATTERN = /^[А-Яа-яЁёA-Za-z\s-]+$/

export function validateField(field, values) {
  switch (field) {
    case 'name': {
      const value = String(values.name || '').trim()
      if (!value) return 'Введите имя'
      if (value.length < 2) return 'Имя должно содержать минимум 2 символа'
      if (!NAME_PATTERN.test(value)) return 'Имя может содержать только буквы, пробел и дефис'
      return ''
    }
    case 'email': {
      const value = String(values.email || '').trim()
      if (!value) return 'Введите e-mail'
      if (!EMAIL_PATTERN.test(value)) return 'Некорректный e-mail, пример: name@example.com'
      return ''
    }
    case 'phone': {
      const value = String(values.phone || '').trim()
      if (!value) return 'Введите телефон'
      if (!PHONE_PATTERN.test(value)) {
        return 'Некорректный телефон, пример: +7 (999) 123-45-67'
      }
      return ''
    }
    case 'productId': {
      if (!String(values.productId || '').trim()) return 'Выберите товар или тему заявки'
      return ''
    }
    case 'comment': {
      const value = String(values.comment || '').trim()
      if (!value) return 'Введите комментарий'
      if (value.length < 10) return 'Комментарий должен содержать минимум 10 символов'
      if (value.length > 500) return 'Комментарий не должен превышать 500 символов'
      return ''
    }
    case 'consent': {
      if (!values.consent) return 'Необходимо согласие на обработку персональных данных'
      return ''
    }
    default:
      return ''
  }
}

export function validateOrderForm(values) {
  const errors = {}
  Object.keys(initialOrderForm).forEach((field) => {
    const message = validateField(field, values)
    if (message) errors[field] = message
  })
  return errors
}

export function isOrderFormEmpty(values) {
  return Object.keys(initialOrderForm).every(
    (field) => values[field] === initialOrderForm[field],
  )
}
