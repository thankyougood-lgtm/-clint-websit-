import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  // The preview proxy hostname comes from the environment, so it is not committed.
  const extraAllowedHosts = (process.env.__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS ?? "")
    .split(",")
    .map((host) => host.trim())
    .filter(Boolean);

  const allowedHosts = extraAllowedHosts.length > 0 ? extraAllowedHosts : ["localhost", "127.0.0.1"];

  // The form key can come from the build environment or from a local .env file.
  const fileEnv = loadEnv(mode, process.cwd(), "");
  const formKey = (process.env.VITE_WEB3FORMS_ACCESS_KEY ?? fileEnv.VITE_WEB3FORMS_ACCESS_KEY ?? "").trim();

  return {
    plugins: [react()],
    define: {
      "import.meta.env.VITE_WEB3FORMS_ACCESS_KEY": JSON.stringify(formKey),
    },
    server: {
      host: "0.0.0.0",
      port: 3000,
      allowedHosts,
    },
    preview: {
      host: "0.0.0.0",
      port: 3000,
      allowedHosts,
    },
  };
});
