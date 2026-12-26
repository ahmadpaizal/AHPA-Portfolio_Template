export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId?: string;
  verificationUrl?: string;
  image: string;
  imageAlt?: string;
  category: string;
}

/**
 * Intentionally empty until verified certificate files and metadata are added.
 * As soon as items are appended here, the interactive 3D gallery and fullscreen
 * certificate viewer render automatically.
 */
export const certificatesData: CertificateItem[] = [];
