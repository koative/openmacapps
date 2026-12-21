import { useEffect, useState } from 'react';
import { SegmentedControl } from 'glisse';

const items = [
  { value: 'all', label: 'All' },
  { value: 'open-source', label: 'Open Source' },
  { value: 'source-available', label: 'Source Available' },
];

/**
 * Search's license filter: Glisse's Segmented Control, whose thumb lifts into
 * a lens. The page's script owns the value in #source-filter: this writes it
 * on a choice ("change") and follows it when the script sets it ("sync").
 */
export default function SourceFilter() {
  const [value, setValue] = useState('all');
  useEffect(() => {
    const field = document.querySelector<HTMLInputElement>('#source-filter')!;
    const follow = () => setValue(field.value || 'all');
    follow();
    field.addEventListener('sync', follow);
    return () => field.removeEventListener('sync', follow);
  }, []);
  return (
    <SegmentedControl
      className="source-filter"
      aria-label="License"
      items={items}
      value={value}
      onValueChange={(next) => {
        setValue(next);
        const field =
          document.querySelector<HTMLInputElement>('#source-filter')!;
        field.value = next === 'all' ? '' : next;
        field.dispatchEvent(new Event('change'));
      }}
    />
  );
}
