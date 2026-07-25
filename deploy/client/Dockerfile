# FROM node:22.21.1

# Build stage
FROM oven/bun:canary AS build

WORKDIR /bun-frontend

COPY package.json ./
COPY bun.lock ./

RUN bun install

COPY . .

RUN bun run build

# Production stage
FROM oven/bun:canary 

WORKDIR /bun-frontend-dist

RUN bun add -g serve

COPY --from=build /bun-frontend/dist ./dist

EXPOSE 3000

CMD [ "serve", "-s", "dist","-l","3000" ]