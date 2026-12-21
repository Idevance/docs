# Both build/runtime base images must come from an approved image source (TB-012).
ARG NODE_IMAGE
FROM ${NODE_IMAGE} AS build
WORKDIR /site
COPY package.json ./
RUN npm install
COPY . .
RUN npm run docs:build

ARG NGINX_IMAGE
FROM ${NGINX_IMAGE} AS runtime
COPY --from=build /site/docs/.vitepress/dist/ /usr/share/nginx/html/
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --retries=3 CMD wget -q -O /dev/null http://127.0.0.1/healthz || exit 1
