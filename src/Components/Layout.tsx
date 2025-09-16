import { Outlet, useLocation } from "react-router-dom";
import MainSlider from "./MainSlider";
import Navbar from "./Navbar";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWebAwesome } from "@fortawesome/free-brands-svg-icons";
import Divider from "./Divider";
import LinkLabel from "./LinkLabel";
import { sliderComponents } from "../Utils/Configs";

export default function Layout() {
  const [expanded, setExpanded] = useState(false);
  const location = useLocation();

  return (
    <div className="flex flex-row h-screen">
      {/* Sidebar */}
      <MainSlider
        expanded={expanded}
        width={expanded ? 250 : 60}
        toggle={() => setExpanded(!expanded)}
        header={<FontAwesomeIcon icon={faWebAwesome} size="2xl" />}
        footer={<>Footer 2025-</>}
      >
        {sliderComponents.map((component, index) => {
          return (
            <div key={index}>
              <LinkLabel
                icon={component.icon}
                label={component.label}
                showLabel={expanded}
                link={component.link}
              />
              <Divider />
            </div>
          );
        })}
      </MainSlider>

      {/* Main content */}
      <div className="flex flex-col flex-1 z-0">
        <Navbar />
        <div
          className={`flex-1 overflow-y-auto overflow-x-hidden z-0 ${location.pathname !== "/home" && "p-7"} `}
        >
          <Outlet />
        </div>
      </div>
    </div>
  );
}
