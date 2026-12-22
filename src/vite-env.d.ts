/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BACKEND_PROVIDER?: 'firebase' | 'dotnet';
  readonly VITE_SUPER_ADMIN_LOGIN_PATH?: string;
  readonly VITE_FIREBASE_API_KEY?: string;
  readonly VITE_FIREBASE_AUTH_DOMAIN?: string;
  readonly VITE_FIREBASE_PROJECT_ID?: string;
  readonly VITE_FIREBASE_STORAGE_BUCKET?: string;
  readonly VITE_FIREBASE_MESSAGING_SENDER_ID?: string;
  readonly VITE_FIREBASE_APP_ID?: string;
  readonly VITE_DOTNET_API_URL?: string;
  readonly VITE_DEV_SUPERADMIN_EMAIL?: string;
  readonly VITE_DEV_SUPERADMIN_PASSWORD?: string;
  readonly VITE_DEV_ADMIN_EMAIL?: string;
  readonly VITE_DEV_ADMIN_PASSWORD?: string;
  readonly VITE_DEV_KIOSK_EMAIL?: string;
  readonly VITE_DEV_KIOSK_PASSWORD?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
