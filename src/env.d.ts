/// <reference path="../.astro/types.d.ts" />

interface ImportMetaEnv {
    readonly GOOGLE_CLIENT_ID: string;
    readonly GOOGLE_CLIENT_SECRET: string;
    readonly GITHUB_CLIENT_ID: string;
    readonly GITHUB_CLIENT_SECRET: string;
    readonly RESEND_API_KEY?: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}