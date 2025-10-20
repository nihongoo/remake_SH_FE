# Stage 1: Build Angular app with dependency caching
FROM node:22.15-alpine AS build

WORKDIR /app

# Cache dependencies
COPY package*.json ./
RUN npm install -g @angular/cli
RUN npm install --no-audit --progress=false --legacy-peer-deps

# Copy rest of the source
COPY angular.json ./
COPY tsconfig*.json ./
COPY src ./src
COPY public ./public

# Build Angular app
RUN npm run build:prod

# Stage 2: Serve using nginx
FROM nginx:alpine

RUN rm -rf /usr/share/nginx/html/*

COPY docker/local/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/safe-house/browser /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
