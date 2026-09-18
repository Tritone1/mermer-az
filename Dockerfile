FROM node:22-alpine

WORKDIR /app

COPY index.html works.html admin.html styles.css admin.css script.js i18n.js works-gallery.js admin.js server.js works-data.json robots.txt sitemap.xml ./
COPY images ./images

ENV NODE_ENV=production
EXPOSE 3000

CMD ["node", "server.js"]
