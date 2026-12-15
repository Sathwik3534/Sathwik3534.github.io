/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Web3Forms access key. Set in .env locally and as a GitHub Actions secret in CI. */
  readonly VITE_WEB3FORMS_KEY?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
