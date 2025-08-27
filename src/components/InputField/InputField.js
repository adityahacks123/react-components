import React, { useState } from 'react';
import styled, { css } from 'styled-components';
import { Eye, EyeOff, X, Loader2 } from 'lucide-react';

const InputContainer = styled.div`
  position: relative;
  width: 100%;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 4px;
  font-size: ${props => props.size === 'small' ? '12px' : props.size === 'large' ? '16px' : '14px'};
  font-weight: 500;
  color: ${props => props.theme === 'dark' ? '#e5e7eb' : '#374151'};
  transition: color 0.2s ease;
`;

const InputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const StyledInput = styled.input`
  width: 100%;
  padding: ${props => {
    const basePadding = props.size === 'small' ? '8px 12px' : props.size === 'large' ? '16px 20px' : '12px 16px';
    const rightPadding = props.hasClearButton || props.type === 'password' ? '40px' : '16px';
    return `${basePadding.split(' ')[0]} ${basePadding.split(' ')[1].split(' ')[0]} ${rightPadding}`;
  }};
  font-size: ${props => props.size === 'small' ? '14px' : props.size === 'large' ? '18px' : '16px'};
  border: 2px solid;
  border-radius: 8px;
  outline: none;
  transition: all 0.2s ease;
  background: ${props => props.theme === 'dark' ? '#1f2937' : '#ffffff'};
  color: ${props => props.theme === 'dark' ? '#f9fafb' : '#111827'};
  
  &::placeholder {
    color: ${props => props.theme === 'dark' ? '#9ca3af' : '#6b7280'};
  }

  /* Variant styles */
  ${props => props.variant === 'filled' && css`
    border-color: ${props => props.theme === 'dark' ? '#374151' : '#e5e7eb'};
    background: ${props => props.theme === 'dark' ? '#374151' : '#f9fafb'};
    
    &:focus {
      border-color: #3b82f6;
      background: ${props => props.theme === 'dark' ? '#1f2937' : '#ffffff'};
    }
  `}

  ${props => props.variant === 'outlined' && css`
    border-color: ${props => props.theme === 'dark' ? '#4b5563' : '#d1d5db'};
    background: transparent;
    
    &:focus {
      border-color: #3b82f6;
      box-shadow: 0 0 0 3px ${props => props.theme === 'dark' ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.1)'};
    }
  `}

  ${props => props.variant === 'ghost' && css`
    border-color: transparent;
    background: transparent;
    border-bottom: 2px solid ${props => props.theme === 'dark' ? '#4b5563' : '#d1d5db'};
    border-radius: 0;
    
    &:focus {
      border-bottom-color: #3b82f6;
    }
  `}

  /* State styles */
  ${props => props.disabled && css`
    opacity: 0.6;
    cursor: not-allowed;
    background: ${props => props.theme === 'dark' ? '#374151' : '#f3f4f6'};
  `}

  ${props => props.invalid && css`
    border-color: #ef4444;
    
    &:focus {
      border-color: #ef4444;
      box-shadow: 0 0 0 3px ${props => props.theme === 'dark' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(239, 68, 68, 0.1)'};
    }
  `}

  ${props => props.loading && css`
    cursor: wait;
  `}
`;

const HelperText = styled.div`
  margin-top: 4px;
  font-size: ${props => props.size === 'small' ? '11px' : props.size === 'large' ? '14px' : '12px'};
  color: ${props => {
    if (props.invalid) return '#ef4444';
    return props.theme === 'dark' ? '#9ca3af' : '#6b7280';
  }};
`;

const ErrorMessage = styled.div`
  margin-top: 4px;
  font-size: ${props => props.size === 'small' ? '11px' : props.size === 'large' ? '14px' : '12px'};
  color: #ef4444;
`;

const IconButton = styled.button`
  position: absolute;
  right: ${props => props.size === 'small' ? '8px' : props.size === 'large' ? '16px' : '12px'};
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border: none;
  background: transparent;
  color: ${props => props.theme === 'dark' ? '#9ca3af' : '#6b7280'};
  cursor: pointer;
  border-radius: 4px;
  transition: all 0.2s ease;

  &:hover {
    background: ${props => props.theme === 'dark' ? '#374151' : '#f3f4f6'};
    color: ${props => props.theme === 'dark' ? '#e5e7eb' : '#374151'};
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`;

const LoadingSpinner = styled(Loader2)`
  animation: spin 1s linear infinite;
  
  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
`;

const InputField = ({
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  loading = false,
  variant = 'outlined',
  size = 'medium',
  theme = 'light',
  type = 'text',
  value,
  onChange,
  onClear,
  showClearButton = false,
  showPasswordToggle = false,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [inputValue, setInputValue] = useState(value || '');

  const handleChange = (e) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    if (onChange) {
      onChange(e);
    }
  };

  const handleClear = () => {
    setInputValue('');
    if (onClear) {
      onClear();
    }
  };

  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  const inputType = type === 'password' && showPassword ? 'text' : type;
  const shouldShowClearButton = showClearButton && inputValue && !disabled && !loading;
  const shouldShowPasswordToggle = showPasswordToggle && type === 'password' && !disabled && !loading;

  return (
    <InputContainer>
      {label && (
        <Label size={size} theme={theme}>
          {label}
        </Label>
      )}
      
      <InputWrapper>
        <StyledInput
          type={inputType}
          placeholder={placeholder}
          disabled={disabled}
          invalid={invalid}
          loading={loading}
          variant={variant}
          size={size}
          theme={theme}
          value={inputValue}
          onChange={handleChange}
          hasClearButton={shouldShowClearButton}
          {...props}
        />
        
        {loading && (
          <IconButton size={size} theme={theme} disabled>
            <LoadingSpinner size={16} />
          </IconButton>
        )}
        
        {shouldShowPasswordToggle && !loading && (
          <IconButton size={size} theme={theme} onClick={togglePassword}>
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </IconButton>
        )}
        
        {shouldShowClearButton && !shouldShowPasswordToggle && !loading && (
          <IconButton size={size} theme={theme} onClick={handleClear}>
            <X size={16} />
          </IconButton>
        )}
      </InputWrapper>
      
      {helperText && !errorMessage && (
        <HelperText size={size} theme={theme} invalid={invalid}>
          {helperText}
        </HelperText>
      )}
      
      {errorMessage && (
        <ErrorMessage size={size}>
          {errorMessage}
        </ErrorMessage>
      )}
    </InputContainer>
  );
};

export default InputField;
