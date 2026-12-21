import { useEffect, useState } from 'react';
import { Combobox, type ComboboxItem } from 'glisse';

interface Props {
  /** The id of the hidden select the page's script filters by. */
  target: string;
  label: string;
  /** Shown while nothing is chosen, as the select's empty option read. */
  placeholder: string;
}

/**
 * A search filter as Glisse's Combobox: type to narrow the list, pick one.
 * The page's script keeps the value in a hidden select: this writes it on a
 * choice ("change") and reads it, and its options, back on "sync", so the
 * tag list follows the counts the script works out.
 */
export default function FilterCombobox({ target, label, placeholder }: Props) {
  const [items, setItems] = useState<ComboboxItem[]>([]);
  const [value, setValue] = useState<string | null>(null);
  useEffect(() => {
    const select = document.getElementById(target) as HTMLSelectElement;
    const follow = () => {
      setItems(
        [...select.options]
          .filter((option) => option.value && !option.hidden)
          .map((option) => ({
            value: option.value,
            label: option.dataset.label ?? option.text,
          })),
      );
      setValue(select.value || null);
    };
    follow();
    select.addEventListener('sync', follow);
    return () => select.removeEventListener('sync', follow);
  }, [target]);
  return (
    <Combobox
      className="filter-combobox"
      aria-label={label}
      placeholder={placeholder}
      size="md"
      items={items}
      value={value}
      empty="No matches"
      onValueChange={(next) => {
        setValue(next);
        const select = document.getElementById(target) as HTMLSelectElement;
        select.value = next ?? '';
        select.dispatchEvent(new Event('change'));
      }}
    />
  );
}
