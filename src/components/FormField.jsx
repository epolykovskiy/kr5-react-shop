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
    as === 'select' ? 'form-select' : as === 'textarea' ? 'form-textarea' : 'form-input',
    error ? 'is-invalid' : '',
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

  return (
    <div className={fullWidth ? 'form-field form-field-full' : 'form-field'}>
      <label className="form-label" htmlFor={id}>
        {label}
        {required && (
          <span className="required-mark" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </label>

      {as === 'select' ? (
        <select {...sharedProps}>{children}</select>
      ) : as === 'textarea' ? (
        <textarea {...sharedProps} />
      ) : (
        <input {...sharedProps} />
      )}

      {hint && (
        <p className="form-hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {error && (
        <p className="field-error" id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
