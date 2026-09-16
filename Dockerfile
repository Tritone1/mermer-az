FROM node:22-alpine

WORKDIR /app

COPY index.html works.html styles.css script.js works-gallery.js server.js ./
COPY images ./images

ENV NODE_ENV=production
EXPOSE 3000

CMD ["node", "server.js"]
