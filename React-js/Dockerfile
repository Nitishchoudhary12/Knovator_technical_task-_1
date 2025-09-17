# Stage 1: Build Stage 
FROM node:20-alpine AS build

# Set environment variables
ENV ENV=raect-js
ENV ENV=Task_type
ENV ENV=Frontend

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY ./src ./src

COPY ./public ./public

RUN npm run build

# Stage 2: Run Stage
FROM nginx:alpine

COPY --from=build /app/build /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
