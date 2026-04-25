module.exports = async () => {
  const { defineConfig } = await import("vite");
  const reactPlugin = (await import("@vitejs/plugin-react")).default;

  return defineConfig({
    plugins: [reactPlugin()],
    server: {
      host: "0.0.0.0",
      port: 5173,
    },
  });
};
