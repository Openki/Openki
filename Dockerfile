# ─────────────────────────────────────────────
# Stage 1 – Builder
# Uses the official Meteor base image to install
# dependencies and produce a self-contained bundle.
# ─────────────────────────────────────────────
FROM geoffreybooth/meteor-base:3.5.2 AS builder

WORKDIR /app
# Copy only dependencies in a separate layer for faster builds
COPY package.json package-lock.json ./
# Install Meteor packages
RUN --mount=type=cache,target=/root/.npm \
meteor npm ci
# Copy the full source to build
COPY . .
RUN meteor build --directory /build --server-only


# ─────────────────────────────────────────────
# Stage 2 – Dependencies
# Installs the production dependencies in a separate stage from the runtime stage
# to exclude build tools from the runtime and reduce potential vulnerabilities.
# ─────────────────────────────────────────────
FROM node:24-trixie-slim AS deps

WORKDIR /app
# Copy the compiled bundle from the builder stage
COPY --from=builder --chown=node:node /build/bundle .
USER node
WORKDIR /app/programs/server
RUN --mount=type=cache,target=/root/.npm \
npm install --omit=dev


# ─────────────────────────────────────────────
# Stage 3 – Runtime
# Lean Node image that just runs the bundle.
# ─────────────────────────────────────────────
FROM node:24-trixie-slim AS runtime

USER node
# Required by Meteor bundles
ENV PORT=3000 \
NODE_ENV=production

WORKDIR /app
# Copy the built app into runtime stage
COPY --from=deps --chown=node:node /app /app
EXPOSE 3000
CMD ["main.js"]
