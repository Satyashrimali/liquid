import { cn } from '../../utils';

/**
 * Internal: label + control + description / error message, shared by the
 * form inputs. Not exported.
 */
export function Field({ rootRef, label, labelFor, labelId, description, error, messageId, required, labelPosition = 'top', end, classNames = {}, className, style, children }) {
  const message = error || description;
  const LabelTag = labelFor ? 'label' : 'div';
  return (
    <div
      ref={rootRef}
      className={cn('flex w-full min-w-0 text-(--lg-text)', labelPosition === 'left' ? 'flex-row items-start gap-3' : 'flex-col gap-1.5', className, classNames.root)}
      style={style}
    >
      {label != null && (
        <LabelTag
          id={labelId}
          htmlFor={labelFor}
          className={cn('text-[13px] leading-snug font-medium', labelPosition === 'left' && 'w-28 shrink-0 pt-[0.7em]', classNames.label)}
        >
          {label}
          {required && (
            <span aria-hidden="true" className={cn('text-(--lg-negative)', classNames.required)}>
              {' *'}
            </span>
          )}
        </LabelTag>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        {children}
        {(message || end) && (
          <div className="flex items-start gap-3 text-[12.5px] leading-snug">
            {message && (
              <span id={messageId} role={error ? 'alert' : undefined} className={cn(error ? cn('text-(--lg-negative)', classNames.error) : cn('text-(--lg-muted)', classNames.description))}>
                {message}
              </span>
            )}
            {end}
          </div>
        )}
      </div>
    </div>
  );
}
