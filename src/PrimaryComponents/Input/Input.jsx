
import React from "react";

const Input = ({ name, placeholder, onChange, style, type = "text", label, value, autoComplete}) => {
  return (
    <div style={{ marginBottom: "15px" }}>
      <label htmlFor={name} style={{ fontSize: "14px", fontWeight: "600" }}>
        {label}
      </label>
      <input id={name} name={name} type={type} placeholder={placeholder} onChange={onChange} value={value} autoComplete={autoComplete} required className={style} style={{ fontSize: "0.8rem", padding: "15px", width: "100%", boxSizing: "border-box" }}/>
    </div>
  );
};

export default Input;
