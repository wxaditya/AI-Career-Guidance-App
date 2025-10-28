// src/config/uploadcare.ts
export const UPLOADCARE_PUBLIC_KEY = "386204f1731c43c49f60"; // Replace with your key from uploadcare.com

export const uploadcareConfig = {
  pubkey: UPLOADCARE_PUBLIC_KEY,
  multiple: false,
  imgOnly: true,
  crop: 'free',
  tabs: 'file camera url',
  previewStep: true,
  clearable: true,
};