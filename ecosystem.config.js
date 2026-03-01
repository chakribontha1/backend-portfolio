/**
 * PM2 Ecosystem Config — manages the Node.js backend process on EC2.
 * Usage: pm2 start ecosystem.config.js --env production
 */
module.exports = {
  apps: [
    {
      name: "portfolio-api",
      script: "./backend/src/server.js",
      instances: "max",         // One worker per CPU core (cluster mode)
      exec_mode: "cluster",
      watch: false,
      max_memory_restart: "512M",

      // Environment variables per deployment stage
      env: {
        NODE_ENV: "development",
        PORT: 5000,
      },
      env_production: {
        NODE_ENV: "production",
        PORT: 5000,
      },

      // Logging
      out_file: "/var/log/portfolio/out.log",
      error_file: "/var/log/portfolio/error.log",
      log_date_format: "YYYY-MM-DD HH:mm:ss Z",

      // Auto-restart on crashes
      autorestart: true,
      restart_delay: 3000,
      max_restarts: 10,

      // Graceful shutdown
      kill_timeout: 5000,
      listen_timeout: 5000,
    },
  ],
};
