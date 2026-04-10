FROM node:22-alpine
WORKDIR /app
COPY package.json ./
RUN npm install --production
COPY bin/ ./bin/
ENTRYPOINT ["node", "bin/cli.js"]
