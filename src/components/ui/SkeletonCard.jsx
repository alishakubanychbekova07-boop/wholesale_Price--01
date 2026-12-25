import React from "react";

const TONES = ["ready", "active", "done", "cancelled"];

function Badge({ children, tone = "ready" }) {
  const safeTone = TONES.includes(tone) ? tone : "ready";
  return <span className={"ui-badge tone-" + safeTone}>{children}</span>;
}

export default Badge;