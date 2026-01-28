import React from 'react';

const EARNTRIX_URL = "https://earntrix.com/user/register.php?ref=Earntrixmarketing";

const CTAButton = ({ text = "Join Now", className = "" }) => {
  const handleClick = () => {
    window.open(EARNTRIX_URL, '_blank', 'noopener,noreferrer');
  };

  // If className includes text color, remove default text-white and add hover:text-white
  const defaultClasses = className.includes('text-') 
    ? 'bg-primary-600 px-8 py-4 rounded-lg hover:bg-primary-700 transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1'
    : 'bg-primary-600 text-white px-8 py-4 rounded-lg hover:bg-primary-700 transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1';

  // Add hover:text-white if custom text color is provided
  const hoverTextClass = className.includes('text-') ? ' hover:text-white' : '';

  return (
    <button
      onClick={handleClick}
      className={`${defaultClasses} ${className}${hoverTextClass}`}
    >
      {text}
    </button>
  );
};

export default CTAButton;
