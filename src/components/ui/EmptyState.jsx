import React from "react";

function EmptyState({ icon, title, description, actionLabel, onAction }) {
  return (
    <div className="ui-empty-state">
      {icon && (
        <div className="ui-empty-icon" aria-hidden="true">
          {icon}
        </div>
      )}
      <h2 className="ui-empty-title">{title}</h2>
      {description && <p className="ui-empty-desc">{description}</p>}
      {actionLabel && onAction && (
        <button type="button" className="ui-empty-btn" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export default EmptyState;