# ============================================
# Stage 1 : Build de l'application React
# ============================================
FROM node:20-alpine AS builder

WORKDIR /app

# Copier d'abord les fichiers de dépendances (optimise le cache Docker)
COPY package.json package-lock.json ./

# Installation reproductible des dépendances
RUN npm ci

# Copier le reste du code source
COPY . .

# Build de production → génère /app/dist
RUN npm run build

# ============================================
# Stage 2 : Runtime Nginx ultra-léger
# ============================================
FROM nginx:alpine AS runtime

# Copier uniquement le build final
COPY --from=builder /app/dist /usr/share/nginx/html

# Config Nginx pour SPA React (fallback vers index.html)
RUN echo 'server { \
    listen 80; \
    root /usr/share/nginx/html; \
    index index.html; \
    location / { \
        try_files $uri $uri/ /index.html; \
    } \
}' > /etc/nginx/conf.d/default.conf

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://localhost/ || exit 1

CMD ["nginx", "-g", "daemon off;"]