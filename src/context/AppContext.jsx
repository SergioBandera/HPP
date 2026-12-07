import PropTypes from "prop-types";
import {
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [applicationSettings, setApplicationSettings] = useState(null);
  const [isApplicationSettingsLoading, setIsApplicationSettingsLoading] =
    useState(true);

  const value = useMemo(
    () => ({
      error,
      isLoading,
      applicationSettings,
      isApplicationSettingsLoading,
      setError,
      setIsLoading,
      setApplicationSettings,
      setIsApplicationSettingsLoading,
    }),
    [
      error,
      isLoading,
      applicationSettings,
      isApplicationSettingsLoading,
      setError,
      setApplicationSettings,
      setIsApplicationSettingsLoading,
      setIsLoading,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

AppProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within AppProvider");
  }
  return context;
};
