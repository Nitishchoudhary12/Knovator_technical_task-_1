# Stage 1: Build React app
FROM node:20-alpine AS build

# Set environment variables
ENV ENV=raect-js-nginx
ENV ENV=Task_type

WORKDIR /app

COPY React-js/package*.json ./

RUN npm ci
COPY React-js .  

RUN npm run build

# Stage 2: Nginx
FROM nginx:alpine

COPY --from=build /app/build /usr/share/nginx/html

COPY nginx/default.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
