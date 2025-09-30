import React, { useState, useRef } from 'react';
import { useOnClickOutside } from '../src/hooks/useOnClickOutside';

export function OnClickOutsideExample() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useOnClickOutside(dropdownRef, () => {
    if (isOpen) {
      console.log('Clicked outside, closing dropdown');
      setIsOpen(false);
    }
  });

  return (
    <div>
      <h2>useOnClickOutside Example</h2>
      <div ref={dropdownRef} style={{ position: 'relative', width: '200px' }}>
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? 'Close' : 'Open'} Dropdown
        </button>
        {isOpen && (
          <div
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              width: '100%',
              background: 'white',
              border: '1px solid #ccc',
              borderRadius: '4px',
              padding: '10px',
              marginTop: '5px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            }}
          >
            <p>Click outside to close</p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ padding: '5px 0' }}>Option 1</li>
              <li style={{ padding: '5px 0' }}>Option 2</li>
              <li style={{ padding: '5px 0' }}>Option 3</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
