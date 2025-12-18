import { useState, useCallback } from 'react';
import { usePathname } from 'next/navigation';

export const useHeader = () => {
  const pathname = usePathname();
  const [messagesOpen, setMessagesOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [sidebarSearchOpen, setSidebarSearchOpen] = useState(false);
  const [sidebarShareOpen, setSidebarShareOpen] = useState(false);
  const [sidebarCalendarOpen, setSidebarCalendarOpen] = useState(false);
  const [sidebarFavoritesOpen, setSidebarFavoritesOpen] = useState(false);
  const [sidebarSecurityOpen, setSidebarSecurityOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const isActivityPage = pathname === '/activity';

  const closeAllDropdowns = useCallback(() => {
    setMessagesOpen(false);
    setNotificationsOpen(false);
    setProfileOpen(false);
  }, []);

  const closeAllSidebarPanels = useCallback(() => {
    setSidebarSearchOpen(false);
    setSidebarShareOpen(false);
    setSidebarCalendarOpen(false);
    setSidebarFavoritesOpen(false);
    setSidebarSecurityOpen(false);
  }, []);

  const toggleMessages = useCallback(() => {
    setMessagesOpen((prev) => !prev);
    closeAllDropdowns();
    if (!messagesOpen) {
      setNotificationsOpen(false);
      setProfileOpen(false);
    }
  }, [messagesOpen, closeAllDropdowns]);

  const toggleNotifications = useCallback(() => {
    setNotificationsOpen((prev) => !prev);
    closeAllDropdowns();
    if (!notificationsOpen) {
      setMessagesOpen(false);
      setProfileOpen(false);
    }
  }, [notificationsOpen, closeAllDropdowns]);

  const toggleProfile = useCallback(() => {
    setProfileOpen((prev) => !prev);
    closeAllDropdowns();
    if (!profileOpen) {
      setMessagesOpen(false);
      setNotificationsOpen(false);
    }
  }, [profileOpen, closeAllDropdowns]);

  const toggleSidebarSearch = useCallback(() => {
    setSidebarSearchOpen((prev) => !prev);
    closeAllSidebarPanels();
    if (!sidebarSearchOpen) {
      setSidebarShareOpen(false);
      setSidebarCalendarOpen(false);
      setSidebarFavoritesOpen(false);
      setSidebarSecurityOpen(false);
    }
  }, [sidebarSearchOpen, closeAllSidebarPanels]);

  const toggleSidebarShare = useCallback(() => {
    setSidebarShareOpen((prev) => !prev);
    closeAllSidebarPanels();
    if (!sidebarShareOpen) {
      setSidebarSearchOpen(false);
      setSidebarCalendarOpen(false);
      setSidebarFavoritesOpen(false);
      setSidebarSecurityOpen(false);
    }
  }, [sidebarShareOpen, closeAllSidebarPanels]);

  const toggleSidebarCalendar = useCallback(() => {
    setSidebarCalendarOpen((prev) => !prev);
    closeAllSidebarPanels();
    if (!sidebarCalendarOpen) {
      setSidebarSearchOpen(false);
      setSidebarShareOpen(false);
      setSidebarFavoritesOpen(false);
      setSidebarSecurityOpen(false);
    }
  }, [sidebarCalendarOpen, closeAllSidebarPanels]);

  const toggleSidebarFavorites = useCallback(() => {
    setSidebarFavoritesOpen((prev) => !prev);
    closeAllSidebarPanels();
    if (!sidebarFavoritesOpen) {
      setSidebarSearchOpen(false);
      setSidebarShareOpen(false);
      setSidebarCalendarOpen(false);
      setSidebarSecurityOpen(false);
    }
  }, [sidebarFavoritesOpen, closeAllSidebarPanels]);

  const toggleSidebarSecurity = useCallback(() => {
    setSidebarSecurityOpen((prev) => !prev);
    closeAllSidebarPanels();
    if (!sidebarSecurityOpen) {
      setSidebarSearchOpen(false);
      setSidebarShareOpen(false);
      setSidebarCalendarOpen(false);
      setSidebarFavoritesOpen(false);
    }
  }, [sidebarSecurityOpen, closeAllSidebarPanels]);

  const toggleSidebarCollapse = useCallback(() => {
    setSidebarCollapsed((prev) => !prev);
    closeAllSidebarPanels();
  }, [closeAllSidebarPanels]);

  const [filterOpen, setFilterOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [addCardOpen, setAddCardOpen] = useState(false);

  // Remove sidebar state management since Popover handles it internally

  const toggleFilter = useCallback(() => {
    setFilterOpen((prev) => !prev);
    setExportOpen(false);
    setAddCardOpen(false);
  }, []);

  const toggleExport = useCallback(() => {
    setExportOpen((prev) => !prev);
    setFilterOpen(false);
    setAddCardOpen(false);
  }, []);

  const toggleAddCard = useCallback(() => {
    setAddCardOpen((prev) => !prev);
    setFilterOpen(false);
    setExportOpen(false);
  }, []);

  return {
    pathname,
    isActivityPage,
    messagesOpen,
    notificationsOpen,
    profileOpen,
    sidebarSearchOpen,
    sidebarShareOpen,
    sidebarCalendarOpen,
    sidebarFavoritesOpen,
    sidebarSecurityOpen,
    sidebarCollapsed,
    setMessagesOpen,
    setNotificationsOpen,
    setProfileOpen,
    setSidebarSearchOpen,
    setSidebarShareOpen,
    setSidebarCalendarOpen,
    setSidebarFavoritesOpen,
    setSidebarSecurityOpen,
    toggleMessages,
    toggleNotifications,
    toggleProfile,
    toggleSidebarSearch,
    toggleSidebarShare,
    toggleSidebarCalendar,
    toggleSidebarFavorites,
    toggleSidebarSecurity,
    toggleSidebarCollapse,
    filterOpen,
    exportOpen,
    addCardOpen,
    setFilterOpen,
    setExportOpen,
    setAddCardOpen,
    toggleFilter,
    toggleExport,
    toggleAddCard,
  };
};

