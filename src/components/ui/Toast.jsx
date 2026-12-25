import React, { useEffect } from "react";

function Toast({ message, visible, onClose, duration = 2400 }) {
  useEffect(() => {
    if (!visible || !onClose) return;
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [visible, onClose, duration]);

  if (!visible || !message) return null;

  return (
    <div className="ui-toast" role="status" aria-live="polite">
      {message}
    </div>
  );
}

export default Toast;