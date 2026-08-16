import React, { createContext, useContext, useState } from 'react';

const ModalContext = createContext();

export function ModalProvider({ children }) {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [isSiteVisitOpen, setIsSiteVisitOpen] = useState(false);
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);
  const [modalProject, setModalProject] = useState(null);

  const openEnquiry = (project = null) => {
    setModalProject(project);
    setIsEnquiryOpen(true);
    setIsSiteVisitOpen(false);
    setIsBrochureOpen(false);
  };

  const openSiteVisit = (project = null) => {
    setModalProject(project);
    setIsSiteVisitOpen(true);
    setIsEnquiryOpen(false);
    setIsBrochureOpen(false);
  };

  const openBrochure = (project = null) => {
    setModalProject(project);
    setIsBrochureOpen(true);
    setIsEnquiryOpen(false);
    setIsSiteVisitOpen(false);
  };

  const closeModals = () => {
    setIsEnquiryOpen(false);
    setIsSiteVisitOpen(false);
    setIsBrochureOpen(false);
    setModalProject(null);
  };

  return (
    <ModalContext.Provider
      value={{
        isEnquiryOpen,
        isSiteVisitOpen,
        isBrochureOpen,
        modalProject,
        openEnquiry,
        openSiteVisit,
        openBrochure,
        closeModals,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}

export const useModal = () => useContext(ModalContext);
