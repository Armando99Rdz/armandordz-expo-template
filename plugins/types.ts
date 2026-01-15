export type SSLPinningExpoPluginConfig = {[hostName: string]: {
  includeSubdomains?: `${boolean}`; 
  pins?: string[];
  expiration?: string;        // optional, ISO date (ej. "2026-12-31")
  cleartextTrafficPermitted?: `${boolean}`; // optional, default "false"
}};