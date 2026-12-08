/// <reference types="vite/client" />

/** Typed environment variables. Values come from Frontend/.env.local (see .env.example). */
interface ImportMetaEnv {
  readonly VITE_GOOGLE_MAPS_API_KEY?: string
  readonly VITE_GOOGLE_MAPS_MAP_ID?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
