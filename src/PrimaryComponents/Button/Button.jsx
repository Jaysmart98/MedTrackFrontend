import React from "react";

const Button = ({ text, src, style, onClick, loading }) => {
  return (
    <div>
      <button type="button" onClick={onClick} className={style} disabled={loading}>
        {src && <img src={src} alt="" />}
        {loading ? "Loading..." : text}
      </button>
    </div>
  );
};

export default Button;

