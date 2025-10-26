import React from 'react';

const SelectButton = ({ 
  children, 
  onClick, 
  selected, 
  variant = 'primary', 
  size = 'medium',
  disabled = false,
  icon = null,
  loading = false
}) => {
  const getVariantStyles = () => {
    const baseStyles = 'relative overflow-hidden font-montserrat cursor-pointer text-center transition-all duration-300 transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900';
    
    switch (variant) {
      case 'primary':
        return `${baseStyles} border ${selected 
          ? 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-black border-yellow-400 shadow-lg shadow-yellow-400/25 font-bold' 
          : 'border-yellow-400 text-yellow-400 bg-transparent hover:bg-yellow-400 hover:text-black hover:shadow-lg hover:shadow-yellow-400/25'
        } focus:ring-yellow-400`;
        
      case 'secondary':
        return `${baseStyles} border ${selected 
          ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white border-blue-500 shadow-lg shadow-blue-500/25 font-bold' 
          : 'border-blue-400 text-blue-400 bg-transparent hover:bg-blue-500 hover:text-white hover:shadow-lg hover:shadow-blue-500/25'
        } focus:ring-blue-400`;
        
      case 'success':
        return `${baseStyles} border ${selected 
          ? 'bg-gradient-to-r from-green-500 to-green-600 text-white border-green-500 shadow-lg shadow-green-500/25 font-bold' 
          : 'border-green-400 text-green-400 bg-transparent hover:bg-green-500 hover:text-white hover:shadow-lg hover:shadow-green-500/25'
        } focus:ring-green-400`;
        
      case 'danger':
        return `${baseStyles} border ${selected 
          ? 'bg-gradient-to-r from-red-500 to-red-600 text-white border-red-500 shadow-lg shadow-red-500/25 font-bold' 
          : 'border-red-400 text-red-400 bg-transparent hover:bg-red-500 hover:text-white hover:shadow-lg hover:shadow-red-500/25'
        } focus:ring-red-400`;
        
      default:
        return `${baseStyles} border border-gray-400 text-gray-400 hover:bg-gray-600 hover:text-white focus:ring-gray-400`;
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return 'px-3 py-1.5 text-sm rounded-md min-w-[60px]';
      case 'medium':
        return 'px-5 py-2.5 text-base rounded-lg min-w-[80px]';
      case 'large':
        return 'px-6 py-3 text-lg rounded-xl min-w-[100px]';
      default:
        return 'px-5 py-2.5 text-base rounded-lg min-w-[80px]';
    }
  };

  const getDisabledStyles = () => {
    return disabled 
      ? 'opacity-50 cursor-not-allowed transform-none hover:scale-100 hover:shadow-none' 
      : '';
  };

  const handleClick = (e) => {
    if (!disabled && !loading && onClick) {
      // Create ripple effect
      const button = e.currentTarget;
      const rect = button.getBoundingClientRect();
      const ripple = document.createElement('span');
      
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
        z-index: 10;
      `;
      
      button.appendChild(ripple);
      
      // Remove ripple after animation
      setTimeout(() => {
        if (ripple.parentNode) {
          ripple.parentNode.removeChild(ripple);
        }
      }, 600);
      
      onClick(e);
    }
  };

  return (
    <>
      <style jsx>{`
        @keyframes ripple {
          to {
            transform: scale(2);
            opacity: 0;
          }
        }
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
      
      <button
        onClick={handleClick}
        disabled={disabled || loading}
        className={`
          ${getVariantStyles()} 
          ${getSizeStyles()} 
          ${getDisabledStyles()}
          flex items-center justify-center space-x-2
          backdrop-blur-sm
          ${selected ? 'ring-2 ring-offset-2 ring-offset-gray-900' : ''}
        `}
        style={{ fontFamily: 'Montserrat, sans-serif' }}
      >
        {loading && (
          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
        )}
        
        {icon && !loading && (
          <span className="w-4 h-4 flex-shrink-0">{icon}</span>
        )}
        
        <span className={loading ? 'opacity-75' : ''}>{children}</span>
        
        {/* Shine effect on hover */}
        <div className="absolute inset-0 -top-10 -left-10 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 hover:opacity-10 transform rotate-12 transition-opacity duration-500 pointer-events-none" />
      </button>
    </>
  );
};

// Export variants for easy access
export const PrimarySelectButton = (props) => <SelectButton {...props} variant="primary" />;
export const SecondarySelectButton = (props) => <SelectButton {...props} variant="secondary" />;
export const SuccessSelectButton = (props) => <SelectButton {...props} variant="success" />;
export const DangerSelectButton = (props) => <SelectButton {...props} variant="danger" />;

export default SelectButton;