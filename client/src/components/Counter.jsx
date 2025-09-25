import React, { useEffect, useRef, useState } from 'react';

const Counter = ({ end, duration = 2000, className = '', ...props }) => {
  const [count, setCount] = useState(0);
  const ref = useRef();

  useEffect(() => {
    let start = 0;
    const increment = end / (duration / 16);
    let frame;
    const step = () => {
      start += increment;
      if (start < end) {
        setCount(Math.floor(start));
        frame = requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [end, duration]);

  return (
    <span className={className} ref={ref} {...props}>{count}</span>
  );
};

export default Counter;
