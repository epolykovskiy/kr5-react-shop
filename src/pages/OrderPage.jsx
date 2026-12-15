import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { FormField } from '../components/FormField'
import { storageKeys } from '../data/storageKeys'
import { useProducts } from '../hooks/useProducts'
import {
  initialOrderForm,
  isOrderFormEmpty,
  validateField,
  validateOrderForm,
} from '../utils/formValidation'
import { readStorage, removeStorage, writeStorage } from '../utils/storage'

function readOrderDraft() {
  const draft = readStorage(storageKeys.orderDraft, null)
  if (!draft || typeof draft !== 'object' || Array.isArray(draft)) return null
  return {
    ...initialOrderForm,
    ...draft,
    consent: Boolean(draft.consent),
  }
}

export function OrderPage() {
  const [searchParams] = useSearchParams()
  const productParam = searchParams.get('product') || ''
  const { products, loading, error, reload } = useProducts()

  const [values, setValues] = useState(() => {
    const draft = readOrderDraft()
    const base = draft || initialOrderForm
    return {
      ...base,
      productId: productParam || base.productId || '',
    }
  })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [successOrder, setSuccessOrder] = useState(null)
  const timerRef = useRef(null)

  useEffect(() => {
    if (isOrderFormEmpty(values)) {
      removeStorage(storageKeys.orderDraft)
    } else {
      writeStorage(storageKeys.orderDraft, values)
    }
  }, [values])

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    },
    [],
  )

  const handleChange = (field) => (event) => {
    const nextValue = field === 'consent' ? event.target.checked : event.target.value
    const nextValues = { ...values, [field]: nextValue }
    setValues(nextValues)

    if (touched[field] || errors[field]) {
      const message = validateField(field, nextValues)
      setErrors((current) => ({ ...current, [field]: message }))
    }
  }

  const handleBlur = (field) => () => {
    setTouched((current) => ({ ...current, [field]: true }))
    const message = validateField(field, values)
    setErrors((current) => ({ ...current, [field]: message }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSuccessOrder(null)

    const nextErrors = validateOrderForm(values)
    const productExists =
      values.productId === 'other' ||
      products.some((product) => String(product.id) === String(values.productId))
    if (values.productId && !productExists) {
      nextErrors.productId = 'Выберите товар из списка или другую тему'
    }

    setTouched(
      Object.keys(initialOrderForm).reduce((acc, field) => ({ ...acc, [field]: true }), {}),
    )
    setErrors(nextErrors)

    const firstErrorField = Object.keys(initialOrderForm).find((field) => nextErrors[field])
    if (firstErrorField) {
      const element = document.getElementById(`order-${firstErrorField}`)
      if (element) element.focus()
      return
    }

    const selectedProduct = products.find(
      (product) => String(product.id) === String(values.productId),
    )
    const productTitle = selectedProduct
      ? selectedProduct.title
      : 'Другая тема / общий вопрос'

    setSubmitting(true)
    timerRef.current = setTimeout(() => {
      setSubmitting(false)
      setSuccessOrder({
        number: `ORD-${String(Date.now()).slice(-6)}`,
        createdAt: new Date().toLocaleString('ru-RU'),
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        productTitle,
        comment: values.comment.trim(),
      })
      setValues(initialOrderForm)
      setErrors({})
      setTouched({})
      removeStorage(storageKeys.orderDraft)
    }, 900)
  }

  const handleNewOrder = () => {
    setSuccessOrder(null)
    setValues(initialOrderForm)
    setErrors({})
    setTouched({})
    removeStorage(storageKeys.orderDraft)
  }

  const errorCount = Object.values(errors).filter(Boolean).length
  const backLink =
    values.productId && values.productId !== 'other' ? `/catalog/${values.productId}` : '/catalog'

  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">
          Главная
        </Link>
        <span className="breadcrumbs__separator"> / </span>
        <span className="breadcrumbs__current">Страница заказа</span>
      </nav>

      <section className="section">
        <h1>Оформление заявки</h1>

        <p className="form-note">
          Учебная форма: данные проверяются только в браузере и никуда не отправляются.
          Черновик сохраняется в браузере автоматически. Обязательные поля отмечены
          звёздочкой.
        </p>

        {successOrder ? (
          <div className="success-message" role="status">
            <h2>Заявка успешно подготовлена</h2>
            <p>
              Данные проверены и готовы к отправке на сервер (имитация отправки). Номер
              заявки: <strong>{successOrder.number}</strong>.
            </p>
            <ul className="success-details">
              <li>
                <span>Дата</span>
                <span>{successOrder.createdAt}</span>
              </li>
              <li>
                <span>Имя</span>
                <span>{successOrder.name}</span>
              </li>
              <li>
                <span>E-mail</span>
                <span>{successOrder.email}</span>
              </li>
              <li>
                <span>Телефон</span>
                <span>{successOrder.phone}</span>
              </li>
              <li>
                <span>Товар или тема</span>
                <span>{successOrder.productTitle}</span>
              </li>
              <li>
                <span>Комментарий</span>
                <span>{successOrder.comment}</span>
              </li>
            </ul>
            <div className="state-actions">
              <button type="button" className="button button--primary" onClick={handleNewOrder}>
                Оформить ещё одну заявку
              </button>
              <Link to="/catalog" className="button button--secondary">
                Вернуться в каталог
              </Link>
            </div>
          </div>
        ) : (
          <>
            {errorCount > 0 && (
              <p className="field-error" role="alert">
                Проверьте форму: найдено ошибок — {errorCount}.
              </p>
            )}

            {error && (
              <p className="field-error" role="alert">
                Не удалось загрузить список товаров: {error}{' '}
                <button type="button" className="button button--secondary" onClick={reload}>
                  Повторить
                </button>
              </p>
            )}

            <form className="order-form" onSubmit={handleSubmit} noValidate>
              <FormField
                id="order-name"
                name="name"
                label="Имя"
                required
                value={values.name}
                onChange={handleChange('name')}
                onBlur={handleBlur('name')}
                error={errors.name || ''}
                placeholder="Введите ваше имя"
                autoComplete="name"
              />

              <FormField
                id="order-email"
                name="email"
                type="email"
                label="E-mail"
                required
                value={values.email}
                onChange={handleChange('email')}
                onBlur={handleBlur('email')}
                error={errors.email || ''}
                placeholder="example@mail.ru"
                autoComplete="email"
              />

              <FormField
                id="order-phone"
                name="phone"
                type="tel"
                label="Телефон"
                required
                value={values.phone}
                onChange={handleChange('phone')}
                onBlur={handleBlur('phone')}
                error={errors.phone || ''}
                hint="Формат: +7 (999) 123-45-67"
                placeholder="+7 (999) 123-45-67"
                autoComplete="tel"
              />

              <FormField
                id="order-productId"
                name="productId"
                as="select"
                label="Товар или тема заявки"
                required
                value={values.productId}
                onChange={handleChange('productId')}
                onBlur={handleBlur('productId')}
                error={errors.productId || ''}
              >
                <option value="">
                  {loading ? 'Загрузка товаров…' : 'Выберите товар или тему'}
                </option>
                {products.map((product) => (
                  <option key={product.id} value={String(product.id)}>
                    {product.title}
                  </option>
                ))}
                <option value="other">Другая тема / общий вопрос</option>
              </FormField>

              <FormField
                id="order-comment"
                name="comment"
                as="textarea"
                label="Комментарий"
                required
                fullWidth
                value={values.comment}
                onChange={handleChange('comment')}
                onBlur={handleBlur('comment')}
                error={errors.comment || ''}
                hint={`Опишите заказ или вопрос. Введено символов: ${values.comment.length} из 500.`}
                placeholder="Укажите дополнительную информацию"
                maxLength={500}
              />

              <div className="order-form__field order-form__field--checkbox">
                <label>
                  <input
                    id="order-consent"
                    name="consent"
                    type="checkbox"
                    checked={values.consent}
                    onChange={handleChange('consent')}
                    onBlur={handleBlur('consent')}
                    aria-invalid={Boolean(errors.consent)}
                    aria-describedby={errors.consent ? 'order-consent-error' : undefined}
                  />
                  Я согласен на обработку персональных данных (обязательно)
                </label>
                {errors.consent && (
                  <span className="field-error" id="order-consent-error" role="alert">
                    {errors.consent}
                  </span>
                )}
              </div>

              <div className="order-form__actions">
                <button type="submit" className="button button--primary" disabled={submitting}>
                  {submitting ? 'Отправляем…' : 'Отправить заявку'}
                </button>
                <Link to={backLink} className="button button--secondary">
                  ← Вернуться в каталог
                </Link>
              </div>
            </form>
          </>
        )}
      </section>
    </>
  )
}
