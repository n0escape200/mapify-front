import { faGear, faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import FloatList from "./FloatList";
import LinkLabel from "./LinkLabel";

export default function Navbar() {
  const [active, setActive] = useState(false);
  return (
    <div
      style={{
        backgroundColor: "rgb(250,250,250)",
        border: "0.1em solid rgb(0,0,0)",
        padding: "2px 15px",
        borderRight: "none",
        borderLeft: "none",
      }}
      className="flex flex-row justify-between"
    >
      <div></div>
      <div className="realtive">
        <FontAwesomeIcon
          onClick={() => {
            setActive(!active);
          }}
          icon={faUser}
        />
        <FloatList active={active} onClose={() => setActive(false)}>
          <LinkLabel
            icon={<FontAwesomeIcon icon={faGear} />}
            label={<>Settings</>}
            link={"settings"}
          />
        </FloatList>
      </div>
    </div>
  );
}
