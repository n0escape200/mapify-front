import React, { useEffect, useRef } from "react";

type FloatListProps = {
  children: React.ReactNode;
  active?: boolean;
  onClose?: () => void; // 👈 callback for closing
};

export default function FloatList({
  children,
  active,
  onClose,
}: FloatListProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        onClose?.();
      }
    }

    if (active) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [active, onClose]);

  return (
    <div
      ref={ref}
      className={`
        absolute bg-neutral-900 z-10 
        transition-all duration-150 ease-in 
        overflow-hidden 
        ${active && "border border-neutral-900 rounded-sm"}
      `}
      style={{
        padding: active ? "5px 10px" : 0,
        top: 31,
        right: 30,
        maxHeight: active ? "500px" : "0px", // 👈 smooth animation
      }}
    >
      {React.Children.map(children, (child, index) => (
        <div style={{ color: "white" }} key={index}>
          {child}
          {index < React.Children.count(children) - 1 && (
            <div className="w-auto h-[0.1em] bg-neutral-900"></div>
          )}
        </div>
      ))}
    </div>
  );
}
