import React, { useState, useEffect } from 'react';
import { useDebounce } from '../src/hooks/useDebounce';

export function DebounceExample() {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  useEffect(() => {
    if (debouncedSearchTerm) {
      console.log('Searching for:', debouncedSearchTerm);
      // API call would go here
    }
  }, [debouncedSearchTerm]);

  return (
    <div>
      <h2>useDebounce Example</h2>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Type to search..."
      />
      <p>Search term: {searchTerm}</p>
      <p>Debounced term: {debouncedSearchTerm}</p>
    </div>
  );
}
