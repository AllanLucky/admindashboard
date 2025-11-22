import { Menu, Popover, Transition } from "@headlessui/react";
import { HiOutlineBell, HiOutlineChatAlt, HiOutlineSearch, HiOutlineMenu } from "react-icons/hi";
import { Fragment, useState } from "react";
import classNames from "classnames";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex justify-between bg-white h-16 px-4 md:px-6 items-center border-b border-gray-200 shadow-sm">
      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-gray-700 p-1 rounded-sm focus:outline-none"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        <HiOutlineMenu fontSize={24} />
      </button>

      {/* Search */}
      <div className="relative flex-1 max-w-full md:max-w-[24rem] ml-2 md:ml-0">
        <HiOutlineSearch
          fontSize={20}
          className="text-gray-400 absolute top-1/2 -translate-y-1/2 left-3"
        />
        <input
          type="text"
          placeholder="Search..."
          className="text-sm focus:outline-none h-10 w-full md:w-[24rem] border border-gray-300 rounded-sm px-4 pl-11 pr-4"
        />
      </div>

      {/* Right Icons */}
      <div className={classNames("items-center gap-2 ml-2 md:flex", mobileOpen ? "flex flex-col absolute top-16 right-0 bg-white p-4 w-48 shadow-md rounded-sm z-20 md:flex-row md:relative md:top-0 md:right-0 md:shadow-none md:p-0" : "hidden md:flex")}>
        {/* Chat Popover */}
        <Popover className="relative">
          {({ open }) => (
            <>
              <Popover.Button
                className={classNames(
                  "inline-flex items-center text-gray-700 hover:text-opacity-100 focus:outline-none active:bg-gray-200 rounded-sm p-1.5",
                  open && "bg-gray-100"
                )}
              >
                <HiOutlineChatAlt fontSize={24} />
              </Popover.Button>

              <Transition
                as={Fragment}
                enter="transition ease-out duration-200"
                enterFrom="opacity-0 translate-y-1"
                enterTo="opacity-100 translate-y-0"
                leave="transition ease-in duration-150"
                leaveFrom="opacity-100 translate-y-0"
                leaveTo="opacity-0 translate-y-1"
              >
                <Popover.Panel className="absolute right-0 z-10 mt-2.5 w-80">
                  <div className="bg-white rounded-sm shadow-md ring-1 ring-black ring-opacity-5 px-2 py-2.5">
                    <strong className="text-gray-700 font-medium">Messages</strong>
                    <div className="mt-2 py-1 text-sm">This is the chat panel</div>
                  </div>
                </Popover.Panel>
              </Transition>
            </>
          )}
        </Popover>

        {/* Bell Popover */}
        <Popover className="relative">
          {({ open }) => (
            <>
              <Popover.Button
                className={classNames(
                  "inline-flex items-center text-gray-700 hover:text-opacity-100 focus:outline-none active:bg-gray-200 rounded-sm p-1.5",
                  open && "bg-gray-100"
                )}
              >
                <HiOutlineBell fontSize={24} />
              </Popover.Button>

              <Transition
                as={Fragment}
                enter="transition ease-out duration-200"
                enterFrom="opacity-0 translate-y-1"
                enterTo="opacity-100 translate-y-0"
                leave="transition ease-in duration-150"
                leaveFrom="opacity-100 translate-y-0"
                leaveTo="opacity-0 translate-y-1"
              >
                <Popover.Panel className="absolute right-0 z-10 mt-2.5 w-80">
                  <div className="bg-white rounded-sm shadow-md ring-1 ring-black ring-opacity-5 px-2 py-2.5">
                    <strong className="text-gray-700 font-medium">Notification</strong>
                    <div className="mt-2 py-1 text-sm">This is the notification panel</div>
                  </div>
                </Popover.Panel>
              </Transition>
            </>
          )}
        </Popover>

        {/* User Menu */}
        <Menu as="div" className="relative inline-block text-left">
          <div>
            <Menu.Button className="ml-2 inline-flex rounded-full focus:outline-none focus:ring-2 focus:ring-neutral-400">
              <span className="sr-only">Open user Menu</span>
              <div
                className="h-10 w-10 rounded-full bg-sky-500 bg-cover bg-no-repeat bg-center"
                style={{ backgroundImage: 'url("/images/allan.jpg")' }}
              >
                <span className="sr-only">Allan Lucky</span>
              </div>
            </Menu.Button>
          </div>

          <Transition
            as={Fragment}
            enter="transition ease-out duration-100"
            enterFrom="transform opacity-0 scale-95"
            enterTo="transform opacity-100 scale-100"
            leave="transition ease-in duration-75"
            leaveFrom="transform opacity-100 scale-100"
            leaveTo="transform opacity-0 scale-95"
          >
            <Menu.Items className="origin-top-right z-10 absolute right-0 mt-2 rounded-sm shadow-sm w-48 p-1 bg-white ring-1 ring-opacity-5 focus:outline-none focus:ring-0 border-none">
              <Menu.Item>
                {({ active }) => (
                  <div
                    onClick={() => navigate('/profile')}
                    className={`${active ? 'bg-gray-100' : ''
                      } group flex w-full items-center rounded-sm px-2 py-2 text-sm text-gray-700 cursor-pointer ring-black`}
                  >
                    Your Profile
                  </div>
                )}
              </Menu.Item>
              <Menu.Item>
                {({ active }) => (
                  <div
                    onClick={() => navigate('/settings')}
                    className={`${active ? 'bg-gray-100' : ''
                      } group flex w-full items-center rounded-sm px-2 py-2 text-sm text-gray-700 focus:bg-gray-200 cursor-pointer ring-black`}
                  >
                    Settings
                  </div>
                )}
              </Menu.Item>
              <Menu.Item>
                {({ active }) => (
                  <div
                    onClick={() => navigate('/logout')}
                    className={`${active ? 'bg-gray-100 text-red-500' : 'text-red-500'
                      } group flex w-full items-center rounded-sm px-2 py-2 text-sm cursor-pointer ring-black`}
                  >
                    Logout
                  </div>
                )}
              </Menu.Item>
            </Menu.Items>
          </Transition>
        </Menu>
      </div>
    </div>
  );
};

export default Header;
