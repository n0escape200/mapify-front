import { faClipboard, faHouse } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export const sliderComponents = [
  {
    icon: <FontAwesomeIcon icon={faClipboard} size="2xl" />,
    label: <>Dashboard</>,
    link: "dashboard",
  },
  {
    icon: <FontAwesomeIcon icon={faHouse} size="2xl" />,
    label: <>Home</>,
    link: "home",
  },
];
