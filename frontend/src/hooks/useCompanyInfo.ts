import { useState, useEffect } from "react";
import type { CompanyInfo } from "@/types/company";
import { getCompanyInfo, updateCompanyInfo } from "@/types/company";

export function useCompanyInfo() {
  const [info, setInfo] = useState<CompanyInfo>(() => getCompanyInfo());

  useEffect(() => {
    const handleStorage = () => {
      setInfo(getCompanyInfo());
    };
    const handleCustom = () => {
      setInfo(getCompanyInfo());
    };
    window.addEventListener("storage", handleStorage);
    window.addEventListener(
      "companyInfoUpdated",
      handleCustom as EventListener,
    );
    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener(
        "companyInfoUpdated",
        handleCustom as EventListener,
      );
    };
  }, []);

  const save = (partial: Partial<CompanyInfo>) => {
    const newInfo = updateCompanyInfo(partial);
    setInfo(newInfo);
    // notify others in same tab
    window.dispatchEvent(new Event("companyInfoUpdated"));
  };

  return { info, save };
}
