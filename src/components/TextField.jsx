import { cx, useId } from './util.js';

/* TextField: labelled input or textarea with hint and error. */
export function TextField({ id: idProp, label, hint, error, multiline, className, optional, rows = 5, type = 'text', ...rest }) {
  const autoId = useId('sn-field');
  const id = idProp || autoId;
  const hintId = `${id}-hint`;
  const errId = `${id}-error`;
  const describedBy = [hint ? hintId : null, error ? errId : null].filter(Boolean).join(' ') || undefined;
  const Control = multiline ? 'textarea' : 'input';
  return (
    <div className={cx('sn-field', error && 'sn-field--error', className)}>
      <label htmlFor={id} className="label sn-field__label">
        {label}
        {optional ? <span className="caption sn-field__optional"> (optional)</span> : null}
      </label>
      {hint ? <p id={hintId} className="body-sm sn-field__hint">{hint}</p> : null}
      <Control id={id} className="sn-field__control body" aria-invalid={error ? 'true' : undefined} aria-describedby={describedBy}
        rows={multiline ? rows : undefined} type={multiline ? undefined : type} {...rest} />
      {error ? <p id={errId} className="body-sm sn-field__error"><strong>Error: </strong>{error}</p> : null}
    </div>
  );
}
