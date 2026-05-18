"use client";

import {
  NAV_MENU_CLOSING_DELAY,
  NAV_MENU_CLOSING_DURATION,
  NAV_MENU_OPENING_DURATION,
} from "@/constants";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

// Navigation menu context type
type NavMenuContextType = {
  isOpen: boolean;
  isOpening: boolean;
  isClosing: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
};

// Create context
const NavMenuContext = createContext<NavMenuContextType | undefined>(undefined);

type NavMenuProviderProps = {
  children: ReactNode;
};

export const NavMenuProvider = ({ children }: NavMenuProviderProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  // Scroll smoothly to the top of the page
  const scrollToTop = () => {
    window.scrollTo({
      top: -100,
      behavior: "smooth",
    });
  };

  // Check if user is at the top of the page
  const isAtTop = () => {
    return window.scrollY <= 0;
  };

  // Open navigation menu
  const open = () => {
    if (!isOpen) {
      scrollToTop();

      // If not at top, wait 1 second before opening to allow scroll to complete
      const delay = isAtTop() ? 0 : 300;

      setTimeout(() => {
        document.body.style.overflow = "hidden";
        setIsOpen(true);
        setIsOpening(true);
        setTimeout(() => {
          setIsOpening(false);
        }, NAV_MENU_OPENING_DURATION);
      }, delay);
    }
  };

  // Close navigation menu
  const close = () => {
    if (isOpen) {
      scrollToTop();

      // If not at top, wait 1 second before closing to allow scroll to complete
      const delay = isAtTop() ? 0 : 300;

      setTimeout(() => {
        document.body.style.overflow = "";
        setIsClosing(true);
        setTimeout(() => {
          setIsOpen(false);
          setTimeout(() => {
            setIsClosing(false);
          }, NAV_MENU_CLOSING_DURATION);
        }, NAV_MENU_CLOSING_DELAY);
      }, delay);
    }
  };

  // Toggle between open and close states
  const toggle = () => {
    if (isOpen) {
      close();
    } else {
      open();
    }
  };

  // Cleanup body overflow style on unmount
  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // Provide navigation menu context
  return (
    <NavMenuContext.Provider
      value={{
        isOpen,
        isOpening,
        isClosing,
        open,
        close,
        toggle,
      }}
    >
      {children}
    </NavMenuContext.Provider>
  );
};

// Hook to access navigation menu context
export const useNavMenu = () => {
  const context = useContext(NavMenuContext);

  if (!context) {
    throw new Error("useNavMenu must be used within a NavMenuProvider");
  }

  return context;
};
