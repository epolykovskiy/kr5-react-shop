export function FormField({
  id,
  label,
  required = false,
  error = '',
  hint = '',
  fullWidth = false,
  as = 'input',
  children,
  className = '',
  ...controlProps
}) {
  const controlClassName = [
    as === 'select'
      ? 'order-form__select'
      : as === 'textarea'
        ? 'order-form__textarea'
        : 'order-form__input',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const describedBy =
    [hint ? `${id}-hint` : '', error ? `${id}-error` : ''].filter(Boolean).join(' ') ||
    undefined

  const sharedProps = {
    id,
    className: controlClassName,
    'aria-invalid': Boolean(error),
    'aria-describedby': describedBy,
    ...controlProps,
  }

  const fieldClassName = fullWidth
    ? 'order-form__field order-form__field--wide'
    : 'order-form__field'

  return (
    <div className={fieldClassName}>
      <label className="order-form__label" htmlFor={id}>
        {label}
        {required && ' *'}
      </label>

      {as === 'select' ? (
        <select {...sharedProps}>{children}</select>
      ) : as === 'textarea' ? (
        <textarea {...sharedProps} />
      ) : (
        <input {...sharedProps} />
      )}

      {hint && (
        <small id={`${id}-hint`}>{hint}</small>
      )}
      {error && (
        <span className="field-error" id={`${id}-error`} role="alert">
          {error}
        </span>
      )}
    </div>
  )
}
