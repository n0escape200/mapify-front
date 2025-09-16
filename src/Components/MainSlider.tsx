import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

type MainSliderProps = {
  children: React.ReactNode;
  expanded: boolean;
  toggle: () => void;
  width: number | string;
  header: React.ReactNode;
  footer: React.ReactNode;
};

export default function MainSlider({
  header,
  footer,
  children,
  toggle,
  width,
}: MainSliderProps) {
  return (
    <div
      className="relative left-0 top-0 h-screen text-white transition-all duration-300 ease-in-out flex flex-col z-10"
      style={{
        width: width,
        backgroundColor: "rgb(51, 51, 51)",
      }}
    >
      <div
        className="absolute top-4"
        style={{
          top: 30,
          right: -27, // offset outside the sidebar
        }}
        onClick={toggle}
      >
        <FontAwesomeIcon
          icon={faArrowRight}
          className="bg-gray-700 text-white p-1 shadow-md hover:bg-gray-600 transition"
        />
      </div>

      {/* Header */}
      <div className="flex justify-center p-2">{header}</div>

      {/* Content + Footer */}
      <div className="flex flex-col flex-1 overflow-hidden justify-between">
        {/* Children centered */}
        <div className="flex flex-col justify-center">{children}</div>

        {/* Footer pinned at bottom */}
        <div className="flex justify-center p-2">{footer}</div>
      </div>
    </div>
  );
}
