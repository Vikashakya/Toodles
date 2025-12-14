# ---------- Build stage ----------
FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

# ---------- Production stage ----------
FROM nginx:alpine

# Remove default config and add custom nginx.conf
RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy frontend build files
COPY --from=build /app/dist /usr/share/nginx/html

# Copy SSL certificates from host
#COPY certs/ /etc/nginx/certs/

# Expose HTTPS port (443) and HTTP port (optional)
#EXPOSE 443
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
