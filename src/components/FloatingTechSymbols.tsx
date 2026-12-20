import { Atom, Code2, Cpu, Radio, Thermometer, Wifi } from 'lucide-react';

const SYMBOLS = [
  { label: 'ESP32', icon: Cpu, left: 7, top: 24 },
  { label: 'Python', icon: Code2, left: 84, top: 20 },
  { label: 'React', icon: Atom, left: 17, top: 72 },
  { label: 'DHT22', icon: Thermometer, left: 90, top: 62 },
  { label: 'MQ-2', icon: Radio, left: 70, top: 86 },
  { label: 'GPIO', icon: Wifi, left: 39, top: 12 },
  { label: 'IoT', icon: Cpu, left: 54, top: 54 },
];

export function FloatingTechSymbols() {
  return (
    <div className="floating-tech-symbols" aria-hidden="true">
      {SYMBOLS.map(({ label, icon: Icon, left, top }, index) => (
        <span
          key={label}
          className="floating-tech-symbol"
          style={{
            left: `${left}%`,
            top: `${top}%`,
            animationDelay: `${index * -1.7}s`,
          }}
        >
          <Icon className="h-4 w-4" strokeWidth={1.7} />
          {label}
        </span>
      ))}
    </div>
  );
}
