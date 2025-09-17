# Stage 1: Build
FROM node:20-alpine AS build

# Set environment variables
ENV ENV=node-js
ENV ENV=Task_type
ENV ENV=backend

WORKDIR /app

COPY package*.json ./

RUN npm install
COPY . .

# Stage 2: Production
FROM node:20-alpine

WORKDIR /app

COPY --from=build /app/package*.json ./

RUN npm install --production
RUN apk add --no-cache curl

COPY --from=build /app ./

EXPOSE 5000

CMD ["node", "server.js"]