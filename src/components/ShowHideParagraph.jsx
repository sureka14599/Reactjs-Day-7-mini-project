import React, { useState } from 'react';

const ShowHideParagraph = () => {
  const [isVisible, setIsVisible] = useState(true);

  const handleToggle = () => {
    setIsVisible(!isVisible);
  };

  return (
    <div>
      <h3>Mini Project 3: Show/Hide Paragraph 🙈</h3>
      <button onClick={handleToggle}>
        {/* Change button text based on current state */}
        {isVisible ? 'Hide Paragraph' : 'Show Paragraph'}
      </button>

      {/* Conditionally render the paragraph based on isVisible state */}
      {isVisible && (
        <p style={{ marginTop: '10px', padding: '10px', border: '1px solid #ccc' }}>
          Hide and seek.
        </p>
      )}
    </div>
  );
};

export default ShowHideParagraph;