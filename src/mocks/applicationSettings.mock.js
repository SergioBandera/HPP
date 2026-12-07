import { IVA } from "../constants";

let applicationSettings = { iva: IVA };
let applicationSettingsPromise;

export const getApplicationSettings = async () => {
  if (!applicationSettingsPromise) {
    applicationSettingsPromise = Promise.resolve({ ...applicationSettings });
  }
  return await applicationSettingsPromise;
};

export const saveApplicationSettings = async (settings) => {
  const iva = settings.iva;
  if (
    typeof iva !== "number" ||
    !Number.isFinite(iva) ||
    iva < 0 ||
    iva > 100
  ) {
    throw new Error("El IVA debe ser un número entre 0 y 100.");
  }

  applicationSettings = { ...applicationSettings, iva };
  applicationSettingsPromise = Promise.resolve({ ...applicationSettings });
  return await applicationSettingsPromise;
};
