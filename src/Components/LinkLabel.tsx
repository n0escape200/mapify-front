import type React from "react";
import { useNavigate } from "react-router-dom";

type CellLsitProps = {
  icon: React.ReactNode;
  label: React.ReactNode;
  showIcon?: boolean;
  showLabel?: boolean;
  link?: string;
};

export default function LinkLabel(props: CellLsitProps) {
  const { icon, label, showIcon = true, showLabel = true, link } = props;
  const navigate = useNavigate();
  return (
    <div
      className={`flex items-center w-auto rounded-lg gap-2 hover:bg-neutral-400 active:bg-neutral-500  transition-all duration-100 cursor-pointer`}
      style={{ margin: "0 10px 0 10px", padding: "5px 0" }}
      onClick={() => {
        if (link) {
          navigate(link);
        }
      }}
    >
      {(showIcon === true || showIcon === undefined) && <div>{icon}</div>}

      <span
        className={`ml-2 transition-all duration-300 ease-in-out`}
        style={{
          opacity: showLabel ? 1 : 0,
          maxWidth: showLabel ? 200 : 0,
          overflow: "hidden",
          whiteSpace: "nowrap",
          margin: 0,
        }}
      >
        {label}
      </span>
    </div>
  );
}
