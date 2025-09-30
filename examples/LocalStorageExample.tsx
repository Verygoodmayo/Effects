import React from 'react';
import { useLocalStorage } from '../src/hooks/useLocalStorage';

export function LocalStorageExample() {
  const [name, setName] = useLocalStorage<string>('user-name', '');
  const [count, setCount] = useLocalStorage<number>('counter', 0);

  return (
    <div>
      <h2>useLocalStorage Example</h2>
      <div>
        <label>
          Name:
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <p>Stored name: {name}</p>
      </div>
      <div>
        <p>Count: {count}</p>
        <button onClick={() => setCount(count + 1)}>Increment</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
      <p style={{ fontSize: '12px', color: '#666' }}>
        Values are persisted in localStorage
      </p>
    </div>
  );
}
