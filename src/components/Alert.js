import React, { useState, useEffect } from "react";
import { CryptoState } from "../context/CryptoContext";
import { 
  CheckCircleIcon, 
  ExclamationCircleIcon, 
  ExclamationTriangleIcon, 
  InformationCircleIcon,
  XMarkIcon,
  BellIcon,
  ShieldCheckIcon,
  CurrencyDollarIcon
} from '@heroicons/react/24/outline';

const CustomAlert = () => {
  const { alert, setAlert } = CryptoState();
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (alert?.open) {
      setIsVisible(true);
      setTimeout(() => setIsAnimating(true), 10);
    } else {
      setIsAnimating(false);
      setTimeout(() => setIsVisible(false), 300);
    }
  }, [alert?.open]);

  const handleClose = (event, reason) => {
    if (reason === "clickaway") return;
    
    setIsAnimating(false);
    setTimeout(() => {
      setAlert({ ...alert, open: false });
    }, 300);
  };

  const getAlertConfig = (type) => {
    const configs = {
      success: {
        icon: <CheckCircleIcon className="w-6 h-6" />,
        bgClass: "bg-gradient-to-r from-green-500 to-emerald-600",
        borderClass: "border-green-400",
        textClass: "text-green-50",
        iconClass: "text-green-100",
        progressClass: "bg-green-300"
      },
      error: {
        icon: <ExclamationCircleIcon className="w-6 h-6" />,
        bgClass: "bg-gradient-to-r from-red-500 to-red-600",
        borderClass: "border-red-400",
        textClass: "text-red-50",
        iconClass: "text-red-100",
        progressClass: "bg-red-300"
      },
      warning: {
        icon: <ExclamationTriangleIcon className="w-6 h-6" />,
        bgClass: "bg-gradient-to-r from-yellow-500 to-orange-500",
        borderClass: "border-yellow-400",
        textClass: "text-yellow-50",
        iconClass: "text-yellow-100",
        progressClass: "bg-yellow-300"
      },
      info: {
        icon: <InformationCircleIcon className="w-6 h-6" />,
        bgClass: "bg-gradient-to-r from-blue-500 to-blue-600",
        borderClass: "border-blue-400",
        textClass: "text-blue-50",
        iconClass: "text-blue-100",
        progressClass: "bg-blue-300"
      },
      // Custom crypto-specific alert types
      price: {
        icon: <CurrencyDollarIcon className="w-6 h-6" />,
        bgClass: "bg-gradient-to-r from-purple-500 to-purple-600",
        borderClass: "border-purple-400",
        textClass: "text-purple-50",
        iconClass: "text-purple-100",
        progressClass: "bg-purple-300"
      },
      security: {
        icon: <ShieldCheckIcon className="w-6 h-6" />,
        bgClass: "bg-gradient-to-r from-indigo-500 to-indigo-600",
        borderClass: "border-indigo-400",
        textClass: "text-indigo-50",
        iconClass: "text-indigo-100",
        progressClass: "bg-indigo-300"
      },
      notification: {
        icon: <BellIcon className="w-6 h-6" />,
        bgClass: "bg-gradient-to-r from-teal-500 to-cyan-600",
        borderClass: "border-teal-400",
        textClass: "text-teal-50",
        iconClass: "text-teal-100",
        progressClass: "bg-teal-300"
      }
    };

    return configs[type] || configs.info;
  };

  if (!isVisible) return null;

  const config = getAlertConfig(alert?.type || 'info');

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 z-40 transition-opacity duration-300 ${
          isAnimating ? 'opacity-20' : 'opacity-0'
        }`}
        onClick={() => handleClose(null, 'backdrop')}
      />
      
      {/* Alert Container */}
      <div 
        className={`fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-md mx-auto px-4 transition-all duration-300 ${
          isAnimating ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-8 opacity-0 scale-95'
        }`}
      >
        <div className={`
          ${config.bgClass} 
          ${config.textClass}
          rounded-xl shadow-2xl border-l-4 ${config.borderClass}
          backdrop-blur-sm bg-opacity-95
          transform transition-all duration-300 hover:scale-105
          relative overflow-hidden
        `}>
          {/* Animated background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent transform -skew-x-12 animate-pulse" />
          </div>
          
          {/* Progress bar for auto-hide */}
          <div className="absolute top-0 left-0 right-0 h-1">
            <div 
              className={`h-full ${config.progressClass} animate-pulse`}
              style={{
                animation: 'progress 3s linear forwards'
              }}
            />
          </div>

          <div className="relative p-4">
            <div className="flex items-start space-x-3">
              {/* Icon */}
              <div className={`flex-shrink-0 ${config.iconClass} animate-bounce`}>
                {config.icon}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                {alert?.title && (
                  <h4 className="font-bold font-montserrat text-lg mb-1">
                    {alert.title}
                  </h4>
                )}
                <p className="text-sm leading-relaxed font-medium">
                  {alert?.message || 'Notification'}
                </p>
                
                {/* Additional info for crypto alerts */}
                {alert?.metadata && (
                  <div className="mt-2 text-xs opacity-90 font-mono">
                    {typeof alert.metadata === 'object' ? (
                      <div className="space-y-1">
                        {Object.entries(alert.metadata).map(([key, value]) => (
                          <div key={key} className="flex justify-between">
                            <span className="capitalize">{key}:</span>
                            <span className="font-semibold">{value}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <span>{alert.metadata}</span>
                    )}
                  </div>
                )}
              </div>

              {/* Close button */}
              <button
                onClick={(e) => handleClose(e, 'close')}
                className={`
                  flex-shrink-0 p-1 rounded-full transition-all duration-200
                  ${config.iconClass} hover:bg-white hover:bg-opacity-20
                  focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50
                  transform hover:scale-110 active:scale-95
                `}
                aria-label="Close alert"
              >
                <XMarkIcon className="w-5 h-5" />
              </button>
            </div>

            {/* Action buttons */}
            {alert?.actions && (
              <div className="flex space-x-2 mt-3 pt-3 border-t border-white border-opacity-20">
                {alert.actions.map((action, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      action.handler?.();
                      handleClose(null, 'action');
                    }}
                    className="px-3 py-1.5 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg text-sm font-medium transition-all duration-200 transform hover:scale-105 active:scale-95 font-montserrat"
                  >
                    {action.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Custom CSS for progress animation */}
      <style jsx>{`
        @keyframes progress {
          from {
            width: 100%;
          }
          to {
            width: 0%;
          }
        }
      `}</style>
    </>
  );
};

// Enhanced Alert Hook for easier usage
export const useCustomAlert = () => {
  const { setAlert } = CryptoState();

  const showAlert = (type, message, options = {}) => {
    setAlert({
      open: true,
      type,
      message,
      title: options.title,
      metadata: options.metadata,
      actions: options.actions
    });
  };

  return {
    showSuccess: (message, options) => showAlert('success', message, options),
    showError: (message, options) => showAlert('error', message, options),
    showWarning: (message, options) => showAlert('warning', message, options),
    showInfo: (message, options) => showAlert('info', message, options),
    showPrice: (message, options) => showAlert('price', message, options),
    showSecurity: (message, options) => showAlert('security', message, options),
    showNotification: (message, options) => showAlert('notification', message, options),
  };
};

// Example usage components
export const AlertExamples = () => {
  const alerts = useCustomAlert();

  const examples = [
    {
      label: "Success Alert",
      handler: () => alerts.showSuccess("Transaction completed successfully!", {
        title: "Success",
        metadata: { amount: "$1,250", coin: "BTC" }
      })
    },
    {
      label: "Error Alert", 
      handler: () => alerts.showError("Failed to connect to exchange", {
        title: "Connection Error"
      })
    },
    {
      label: "Price Alert",
      handler: () => alerts.showPrice("Bitcoin reached your target price!", {
        title: "Price Alert",
        metadata: { price: "$45,000", change: "+5.2%" },
        actions: [
          { label: "View Chart", handler: () => console.log("View chart") },
          { label: "Trade Now", handler: () => console.log("Trade now") }
        ]
      })
    },
    {
      label: "Security Alert",
      handler: () => alerts.showSecurity("New login detected from unknown device", {
        title: "Security Notice",
        actions: [
          { label: "Review", handler: () => console.log("Review security") }
        ]
      })
    }
  ];

  return (
    <div className="p-6 space-y-4">
      <h3 className="text-xl font-bold text-white mb-4">Alert Examples</h3>
      <div className="grid grid-cols-2 gap-4">
        {examples.map((example, index) => (
          <button
            key={index}
            onClick={example.handler}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-montserrat"
          >
            {example.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CustomAlert;