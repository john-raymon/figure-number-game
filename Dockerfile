# syntax = docker/dockerfile:1
ARG NODE_VERSION=22.12.0
FROM node:${NODE_VERSION}-slim AS base

WORKDIR /app
ENV NODE_ENV="production"

# --- Build Stage ---
FROM base AS build
COPY package.json package-lock.json ./
RUN npm ci --include=dev
COPY . .
RUN npm run build

# --- Final Stage ---
FROM base
# Only copy the built assets and package files
COPY --from=build /app/dist /app/dist
COPY --from=build /app/package.json /app/package.json

# We use npx to run http-server so we don't even need to install it permanently
EXPOSE 3000
CMD [ "npx", "http-server", "dist", "-p", "3000", "-c-1" ]