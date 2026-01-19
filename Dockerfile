# ---- Base ----
FROM oven/bun:1.1.6 AS base
WORKDIR /app

# ---- Dependencies ----
FROM base AS deps
COPY package.json bun.lockb ./
RUN bun install --frozen-lockfile

# ---- Build ----
FROM deps AS build
COPY . .
RUN bun run build

# ---- Runtime ----
FROM base AS runtime
ENV NODE_ENV=production

COPY --from=build /app/dist ./dist
COPY --from=build /app/package.json ./
COPY --from=build /app/bun.lockb ./
COPY --from=deps /app/node_modules ./node_modules

EXPOSE 4000

CMD ["bun", "dist/server.js"]
