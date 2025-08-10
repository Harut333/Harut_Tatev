import React from 'react';
import ReactModal from 'react-modal';
import { FaTimes } from 'react-icons/fa';

// Set the app element for accessibility
if (typeof window !== 'undefined') {
  ReactModal.setAppElement('#root');
}

const Modal = ({ 
  isOpen, 
  onRequestClose, 
  children, 
  contentLabel,
  maxWidth = 'max-w-4xl',
  showCloseButton = true 
}) => {
  const customStyles = {
    overlay: {
      backgroundColor: 'rgba(0, 0, 0, 0.75)',
      zIndex: 9999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
    },
    content: {
      position: 'relative',
      top: 'auto',
      left: 'auto',
      right: 'auto',
      bottom: 'auto',
      border: 'none',
      background: '#FEFCFA',
      borderRadius: '12px',
      padding: '0',
      maxHeight: '90vh',
      maxWidth: '90vw',
      width: '100%',
      overflow: 'auto',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    },
  };

  return (
    <ReactModal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      style={customStyles}
      contentLabel={contentLabel}
      closeTimeoutMS={300}
      shouldCloseOnEsc={true}
      shouldCloseOnOverlayClick={true}
      className={`${maxWidth} mx-auto`}
    >
      <div className="relative">
        {/* Close Button */}
        {showCloseButton && (
          <button
            onClick={onRequestClose}
            className="absolute top-4 right-4 z-10 w-10 h-10 bg-white hover:bg-wedding-beige rounded-full shadow-lg flex items-center justify-center transition-all duration-300 transform hover:scale-110"
            aria-label="Close modal"
          >
            <FaTimes className="text-wedding-charcoal" />
          </button>
        )}

        {/* Modal Content */}
        <div className="p-6 md:p-8">
          {children}
        </div>
      </div>
    </ReactModal>
  );
};

export default Modal;
