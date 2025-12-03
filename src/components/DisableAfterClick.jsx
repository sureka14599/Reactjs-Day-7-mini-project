import React, { useState } from 'react';

const DisableAfterClick = () => {
  const [buttonText, setButtonText] = useState('Click Me Once');
  const [isDisabled, setIsDisabled] = useState(false);

  const handleClick = () => {
    setButtonText('Button Clicked');
    setIsDisabled(true); 
  };

  return (
    <div>
      <h3>Mini Project 4: Disable After Click 🛑</h3>
      <button onClick={handleClick} disabled={isDisabled}>
        {buttonText}
      </button>
      {isDisabled && (
        <p style={{ color: 'red', marginTop: '10px' }}>
          This button is now disabled!
        </p>
      )}
    </div>
  );
};

export default DisableAfterClick;