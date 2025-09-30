# Effects

A library of custom React hooks and effects for common use cases.

## Installation

```bash
npm install @verygoodmayo/effects
```

## Hooks

### useDebounce

Debounces a value with a specified delay.

```tsx
import { useDebounce } from '@verygoodmayo/effects';

function SearchComponent() {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  useEffect(() => {
    // API call with debouncedSearchTerm
  }, [debouncedSearchTerm]);

  return <input value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />;
}
```

### useLocalStorage

Syncs state with localStorage for persistent storage.

```tsx
import { useLocalStorage } from '@verygoodmayo/effects';

function ThemeComponent() {
  const [theme, setTheme] = useLocalStorage('theme', 'light');

  return (
    <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
      Current theme: {theme}
    </button>
  );
}
```

### useWindowSize

Tracks the current window dimensions.

```tsx
import { useWindowSize } from '@verygoodmayo/effects';

function ResponsiveComponent() {
  const { width, height } = useWindowSize();

  return (
    <div>
      Window size: {width} x {height}
    </div>
  );
}
```

### useOnClickOutside

Detects clicks outside of a specified element.

```tsx
import { useOnClickOutside } from '@verygoodmayo/effects';
import { useRef } from 'react';

function DropdownComponent() {
  const ref = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  useOnClickOutside(ref, () => setIsOpen(false));

  return (
    <div ref={ref}>
      <button onClick={() => setIsOpen(true)}>Open</button>
      {isOpen && <div>Dropdown content</div>}
    </div>
  );
}
```

### useInterval

Sets up a declarative interval that can be paused.

```tsx
import { useInterval } from '@verygoodmayo/effects';

function TimerComponent() {
  const [count, setCount] = useState(0);
  const [delay, setDelay] = useState(1000);
  const [isRunning, setIsRunning] = useState(true);

  useInterval(
    () => {
      setCount(count + 1);
    },
    isRunning ? delay : null
  );

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setIsRunning(!isRunning)}>
        {isRunning ? 'Pause' : 'Resume'}
      </button>
    </div>
  );
}
```

## License

MIT
