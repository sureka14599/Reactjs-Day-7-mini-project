import React, { useState } from 'react';

const NameForm = () => {
  const [nameInput, setNameInput] = useState('');
  const [displayName, setDisplayName] = useState('');

  const handleChange = (event) => {
    setNameInput(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault(); 
    setDisplayName(nameInput);
    setNameInput('');
  };

  return (
    <div>
      <h3>Mini Project 2: Name Form ✍️</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={nameInput}
          onChange={handleChange}
          placeholder="Enter your name"
        />
        <button type="submit">Submit Name</button>
      </form>
      {/* Conditionally display the name */}
      {displayName && (
        <p>Hello, <strong>{displayName}</strong>!</p>
      )}
    </div>
  );
};

export default NameForm;