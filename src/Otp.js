import { useState, useRef, useEffect } from "react";

const OtpContainer = ({ n }) => {
  const [otp, setOtp] = useState(() => Array(n).fill(""));
  const inputRef = useRef([]);

  useEffect(() => {
    inputRef.current[0].focus();
  }, []);

  function handleChange(val, index) {
    const newVal = val[val.length - 1];

    if (newVal >= 0 && newVal <= 9) {
      setOtp((prev) =>
        prev.map((curr, id) => {
          if (id === index) return newVal;
          return curr;
        })
      );
      handleNext(index + 1);
    }
  }

  function handleKeyUp(key, index) {
    if (key === "ArrowRight") handleNext(index + 1);
    if (key === "ArrowLeft") handlePrev(index - 1);
    if (key === "Backspace") {
      if (otp[index] === "") {
        handlePrev(index - 1);
        return;
      }
      setOtp((prev) =>
        prev.map((curr, id) => {
          if (id === index) return "";
          return curr;
        })
      );
    }
  }

  function handleNext(index) {
    if (index >= n) return;
    inputRef.current[index].focus();
  }
  function handlePrev(index) {
    if (index < 0) return;
    inputRef.current[index].focus();
  }
  return (
    <div className="otp-container">
      {otp.map((val, index) => (
        <input
          className="otp-input"
          value={val}
          key={index}
          ref={(currEl) => (inputRef.current[index] = currEl)}
          onChange={(e) => handleChange(e.target.value, index)}
          onKeyUp={(e) => handleKeyUp(e.key, index)}
        />
      ))}
    </div>
  );
};

export default OtpContainer;
