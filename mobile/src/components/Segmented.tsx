import { useId } from 'react';
import { motion } from 'motion/react';
import { spring } from '../motion';

interface SegmentedProps<T extends string> {
  legend: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}

/** Pick one of a few. Real radio buttons underneath, so arrow keys work. */
export function Segmented<T extends string>({ legend, value, options, onChange }: SegmentedProps<T>) {
  const id = useId();
  return (
    <fieldset className="segmented">
      <legend className="sr-only">{legend}</legend>
      {options.map((option) => (
        <label key={option.value}>
          <input type="radio" name={id} className="sr-only" checked={option.value === value}
            onChange={() => onChange(option.value)} />
          {option.value === value && <motion.span layoutId={id} className="segment-on" transition={spring.snappy} />}
          <span className="segment-label">{option.label}</span>
        </label>
      ))}
    </fieldset>
  );
}
