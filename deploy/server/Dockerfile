# FROM node:22.21.1
FROM oven/bun:canary

WORKDIR /backend

COPY package.json ./
COPY bun.lock ./

RUN bun install

COPY . .

EXPOSE 4000

CMD [ "bun","index.ts" ]