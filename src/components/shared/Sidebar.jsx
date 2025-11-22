import { FcBullish } from "react-icons/fc";
import { DASHBOARD_SIDEBAR_LINKS, DASHBOARD_SIDEBAR_BOTTOM_LINKS } from "../../lib/constants";
import { Link, useLocation } from "react-router-dom";
import classNames from "classnames";

const linkClasses =
  "flex items-center gap-3 px-3 py-2 font-light hover:bg-neutral-800 hover:no-underline active:bg-neutral-800 rounded-md transition text-base no-underline";

const Sidebar = () => {
  return (
    <div className="flex flex-col bg-neutral-900 w-full md:w-60 p-3 text-white min-h-screen">
      {/* Logo */}
      <div className="flex items-center gap-2 px-1 py-3">
        <FcBullish fontSize={24} />
        <span className="text-neutral-100 text-lg">ZentroMart</span>
      </div>

      {/* Top Links */}
      <div className="flex-1 py-8 flex flex-col gap-1">
        {DASHBOARD_SIDEBAR_LINKS.map((item) => (
          <SidebarLink key={item.key} item={item} />
        ))}
      </div>

      {/* Bottom Links */}
      <div className="mt-4 border-t border-neutral-700 pt-3">
        {DASHBOARD_SIDEBAR_BOTTOM_LINKS.map((item) => (
          <SidebarLink key={item.key} item={item} />
        ))}
      </div>
    </div>
  );
};

function SidebarLink({ item }) {
  const { pathname } = useLocation();
  const isActive = pathname === item.path;

  // Make logout red, others default to white
  const textColor = item.key === "logout" ? "text-red-500" : item.color || "text-white";

  return (
    <Link
      to={item.path}
      className={classNames(linkClasses, textColor, isActive && "bg-neutral-700 font-medium")}
    >
      <span className={classNames("text-xl", textColor)}>
        {item.icon}
      </span>
      <span className={textColor}>{item.label}</span>
    </Link>
  );
}

export default Sidebar;
