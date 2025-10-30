import React, { useState, useRef, useEffect, ChangeEvent, KeyboardEvent } from 'react';

interface PasswordProps {
  onSuccess: () => void;
}

const CORRECT_PASSWORD = '963813';

const Password: React.FC<PasswordProps> = ({ onSuccess }) => {
  const [passcode, setPasscode] = useState<string[]>(new Array(6).fill(''));
  const [error, setError] = useState<string>('');
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const triggerCheck = (currentPasscode: string[]) => {
    const enteredPasscode = currentPasscode.join('');
    if (enteredPasscode.length === 6) {
      if (enteredPasscode === CORRECT_PASSWORD) {
        setError('');
        // Add a slight delay for better UX before transitioning
        setTimeout(onSuccess, 300);
      } else {
        setError('Incorrect Passcode');
        const rootEl = document.getElementById('passcode-container');
        rootEl?.classList.add('animate-shake');
        
        setTimeout(() => {
          setPasscode(new Array(6).fill(''));
          inputRefs.current[0]?.focus();
          rootEl?.classList.remove('animate-shake');
          setError('');
        }, 800);
      }
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
    const { value } = e.target;
    // Allow only single digits
    if (!/^\d?$/.test(value)) return;
    
    const newPasscode = [...passcode];
    newPasscode[index] = value;
    setPasscode(newPasscode);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
    
    if (newPasscode.join('').length === 6) {
      triggerCheck(newPasscode);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !passcode[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const paste = e.clipboardData.getData('text');
    if (/^\d{6}$/.test(paste)) {
      const newPasscode = paste.split('');
      setPasscode(newPasscode);
      triggerCheck(newPasscode);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 w-full">
       <div id="passcode-container" className="w-full max-w-sm flex flex-col items-center">
        <h2 className="text-2xl font-bold text-center text-gradient text-glow mb-8">Enter Passcode</h2>
        <div className="flex items-center gap-2 sm:gap-3" onPaste={handlePaste}>
          {passcode.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              type="tel" // Use tel for better mobile numeric keyboard
              maxLength={1}
              pattern="\d*"
              value={digit}
              onChange={(e) => handleChange(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="w-12 h-14 sm:w-14 sm:h-16 text-center text-3xl font-bold bg-gray-800/50 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 input-glow border border-purple-500/30 text-white"
              autoComplete="one-time-code"
            />
          ))}
        </div>
        {error && <p className="text-red-400 mt-6 text-center animate-pulse">{error}</p>}
      </div>
    </div>
  );
};

export default Password;
