import iconAbout from "bootstrap-icons/icons/info-circle.svg?raw";
import iconAi from "bootstrap-icons/icons/robot.svg?raw";
import iconArchive from "bootstrap-icons/icons/file-earmark-zip.svg?raw";
import iconAutomation from "bootstrap-icons/icons/gear-wide-connected.svg?raw";
import iconBriefcase from "bootstrap-icons/icons/briefcase.svg?raw";
import iconCalculator from "bootstrap-icons/icons/calculator.svg?raw";
import iconCalendar from "bootstrap-icons/icons/calendar3.svg?raw";
import iconChat from "bootstrap-icons/icons/chat-dots.svg?raw";
import iconCheck from "bootstrap-icons/icons/check2.svg?raw";
import iconCheckCircle from "bootstrap-icons/icons/check2-circle.svg?raw";
import iconClose from "bootstrap-icons/icons/x-lg.svg?raw";
import iconCloud from "bootstrap-icons/icons/cloud-check.svg?raw";
import iconCode from "bootstrap-icons/icons/code-slash.svg?raw";
import iconCompass from "bootstrap-icons/icons/compass.svg?raw";
import iconData from "bootstrap-icons/icons/database.svg?raw";
import iconDesktop from "bootstrap-icons/icons/pc-display.svg?raw";
import iconDocuments from "bootstrap-icons/icons/file-earmark-text.svg?raw";
import iconMissingPage from "bootstrap-icons/icons/file-earmark-x.svg?raw";
import iconExternal from "bootstrap-icons/icons/box-arrow-up-right.svg?raw";
import iconFlow from "bootstrap-icons/icons/diagram-3.svg?raw";
import iconForward from "bootstrap-icons/icons/arrow-right.svg?raw";
import iconHelp from "bootstrap-icons/icons/question-circle.svg?raw";
import iconHome from "bootstrap-icons/icons/house-door.svg?raw";
import iconKey from "bootstrap-icons/icons/key.svg?raw";
import iconLaunch from "bootstrap-icons/icons/rocket-takeoff.svg?raw";
import iconLocation from "bootstrap-icons/icons/geo-alt.svg?raw";
import iconLock from "bootstrap-icons/icons/lock-fill.svg?raw";
import iconMail from "bootstrap-icons/icons/envelope.svg?raw";
import iconMaintenance from "bootstrap-icons/icons/tools.svg?raw";
import iconMenu from "bootstrap-icons/icons/list.svg?raw";
import iconPackages from "bootstrap-icons/icons/tags.svg?raw";
import iconPeople from "bootstrap-icons/icons/people.svg?raw";
import iconPhone from "bootstrap-icons/icons/telephone.svg?raw";
import iconReview from "bootstrap-icons/icons/person-check.svg?raw";
import iconSend from "bootstrap-icons/icons/send.svg?raw";
import iconServices from "bootstrap-icons/icons/gear.svg?raw";
import iconShield from "bootstrap-icons/icons/shield-check.svg?raw";
import iconSpark from "bootstrap-icons/icons/stars.svg?raw";
import iconSupport from "bootstrap-icons/icons/headset.svg?raw";
import iconValidate from "bootstrap-icons/icons/clipboard-check.svg?raw";
import iconVideoCall from "bootstrap-icons/icons/person-video3.svg?raw";
import iconWeb from "bootstrap-icons/icons/window.svg?raw";
import iconWebapp from "bootstrap-icons/icons/window-stack.svg?raw";
import iconWhatsApp from "bootstrap-icons/icons/whatsapp.svg?raw";
import iconWordpress from "bootstrap-icons/icons/wordpress.svg?raw";
import iconFrontendDevices from "../assets/icons/frontend-devices.svg?raw";
import iconSpringBoot from "../assets/icons/spring-boot.svg?raw";

const icons: Readonly<Record<string, string>> = {
  about: iconAbout,
  ai: iconAi,
  archive: iconArchive,
  automation: iconAutomation,
  briefcase: iconBriefcase,
  calculator: iconCalculator,
  calendar: iconCalendar,
  chat: iconChat,
  check: iconCheck,
  checkCircle: iconCheckCircle,
  close: iconClose,
  cloud: iconCloud,
  code: iconCode,
  compass: iconCompass,
  data: iconData,
  desktop: iconDesktop,
  documents: iconDocuments,
  external: iconExternal,
  flow: iconFlow,
  forward: iconForward,
  frontendDevices: iconFrontendDevices,
  help: iconHelp,
  home: iconHome,
  key: iconKey,
  launch: iconLaunch,
  location: iconLocation,
  lock: iconLock,
  mail: iconMail,
  maintenance: iconMaintenance,
  menu: iconMenu,
  missingPage: iconMissingPage,
  packages: iconPackages,
  people: iconPeople,
  phone: iconPhone,
  review: iconReview,
  send: iconSend,
  services: iconServices,
  shield: iconShield,
  spark: iconSpark,
  springBoot: iconSpringBoot,
  support: iconSupport,
  validate: iconValidate,
  videoCall: iconVideoCall,
  web: iconWeb,
  webapp: iconWebapp,
  whatsapp: iconWhatsApp,
  wordpress: iconWordpress,
};

export const Icon = ({ name = "spark" }) => (
  <span
    className="icon"
    aria-hidden="true"
    dangerouslySetInnerHTML={{ __html: icons[name] || icons.spark }}
  />
);
