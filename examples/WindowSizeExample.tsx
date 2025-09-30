import React from 'react';
import { useWindowSize } from '../src/hooks/useWindowSize';

export function WindowSizeExample() {
  const { width, height } = useWindowSize();

  return (
    <div>
      <h2>useWindowSize Example</h2>
      <p>Current window size:</p>
      <p>
        Width: {width}px
        <br />
        Height: {height}px
      </p>
      <div
        style={{
          padding: '10px',
          background: '#f0f0f0',
          borderRadius: '4px',
          marginTop: '10px',
        }}
      >
        {width < 768 ? (
          <p>Mobile view</p>
        ) : width < 1024 ? (
          <p>Tablet view</p>
        ) : (
          <p>Desktop view</p>
        )}
      </div>
    </div>
  );
}
