# FROM node:22.21.1

# Build stage
FROM oven/bun:canary AS build

WORKDIR /vite-frontend

COPY package.json ./
COPY bun.lock ./

RUN bun install

COPY . .

RUN bun run build

# Production stage
FROM oven/bun:canary 

WORKDIR /vite-frontend-dist

RUN bun add -g serve

COPY --from=build /vite-frontend/dist ./dist

EXPOSE 3001

CMD [ "serve", "-s", "dist","-l","3001" ]