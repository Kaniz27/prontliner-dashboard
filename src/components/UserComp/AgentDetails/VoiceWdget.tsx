"use client";

import { useEffect, useRef } from "react";

const VoiceWidget = ({ agent }) => {
  const widgetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!widgetRef.current) return;

    widgetRef.current.innerHTML = "";

    if (!agent?.widgets) return;

    const container = document.createElement("div");
    container.innerHTML = agent.widgets;

    // Append HTML nodes to container
    while (container.firstChild) {
      widgetRef.current.appendChild(container.firstChild);
    }

    // Execute <script> tags inside widget only
    const scripts = widgetRef.current.querySelectorAll("script");

    scripts.forEach((oldScript) => {
      const newScript = document.createElement("script");

      // copy script attributes
      [...oldScript.attributes].forEach((attr) =>
        newScript.setAttribute(attr.name, attr.value)
      );

      if (oldScript.src) {
        // external script
        newScript.src = oldScript.src;
      } else {
        // inline script
        newScript.text = oldScript.innerHTML;
      }

      // remove old script
      oldScript.remove();

      // Append executable script into widget container
      widgetRef.current.appendChild(newScript);
    });
  }, [agent]);

  return (
    <div className="relative">
      <div ref={widgetRef} />
    </div>
  );
};

export default VoiceWidget;
