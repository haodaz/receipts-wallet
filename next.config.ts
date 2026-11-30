import type { NextConfig } from "next";

const config: NextConfig = {
  // The Stellar SDK and x402 packages run on the server only, as plain Node modules.
  serverExternalPackages: ["@stellar/stellar-sdk", "@x402/stellar", "@x402/fetch", "@x402/core"],
  // Visitors from the README and the submission land in the wallet itself; the lo-fi board lives at /lofi.
  async redirects() {
    return [{ source: "/", destination: "/ws/home", permanent: false }];
  },
};

export default config;
