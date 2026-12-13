import { useState } from 'react';

// Password field with show/hide button (its own small piece of state)
export default function PasswordInput({ id, value, onChange, placeholder, invalid }) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="input-password">
      <input
        type={visible ? 'text' : 'password'}
        id={id}
        className={`input-elora ${invalid ? 'is-invalid' : ''}`}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
      <button type="button" className="toggle-password" onClick={() => setVisible(!visible)} aria-label="Show or hide password">
        <i className={`bi ${visible ? 'bi-eye-slash' : 'bi-eye'}`}></i>
      </button>
    </div>
  );
}
