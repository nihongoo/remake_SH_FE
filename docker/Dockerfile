
FROM aninfosys.asia:8082/safehouse-menu-fe-cache:latest as build
WORKDIR /app
RUN mkdir -p /dist/safe-house
COPY package.json ./
COPY package-lock.json ./
COPY angular.json ./
COPY tsconfig*.json ./
COPY src ./src
COPY public ./public
RUN npm run build

FROM nginx
COPY --from=build /app/dist/safe-house/browser /usr/share/nginx/html
