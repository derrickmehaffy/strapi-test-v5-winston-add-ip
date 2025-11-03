"use strict";

const {
  winston,
  formats: { prettyPrint, levelFilter },
} = require("@strapi/logger");

module.exports = {
  transports: [
    new winston.transports.Console({
      level: "http",
      format: winston.format.combine(
        levelFilter("http"),
        winston.format.printf((info) => {
          // Access the request context to get IP address
          const ctx = strapi.requestContext.get();
          const ip = ctx?.request?.ip || "N/A";

          return `${info.timestamp} [${info.level}] ${ip} - ${info.message}`;
        })
      ),
    }),
  ],
};
