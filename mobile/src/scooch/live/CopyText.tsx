export function CopyText({ label, text, rows }: { label: string; text: string; rows?: number }) {
  return <textarea aria-label={label} rows={rows} readOnly value={text}
    onFocus={e => e.currentTarget.select()}
    onClick={e => selectCopy(e.currentTarget)} />;
}

// WebKit places the caret after the tap handler finishes.
export function selectCopy(field: HTMLTextAreaElement | HTMLInputElement) {
  requestAnimationFrame(() => {
    if (field === document.activeElement) field.setSelectionRange(0, field.value.length);
  });
}
