// PM2 process file — run Day Mode as a long-lived Node.js service (next start, NOT static export)
module.exports = {
  apps: [
    {
      name: "daymode",
      script: "node_modules/next/dist/bin/next",
      args: "start -p 3000",
      cwd: __dirname,
      instances: 1,
      exec_mode: "fork",
      autorestart: true,
      max_memory_restart: "700M",
      env: { NODE_ENV: "production", PORT: 3000 },
    },
  ],
};
