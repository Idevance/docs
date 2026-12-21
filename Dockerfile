# Both base images must come from an approved image source (TB-012).
ARG NODE_IMAGE
ARG NGINX_IMAGE
FROM ${NODE_IMAGE} AS build
WORKDIR /site
COPY package.json package-lock.json ./
# npm ci installs exactly what package-lock.json pins. The registry flag carries
# only the address of the internal npm registry (no credentials) so the build
# stage resolves dependencies from the internal registry (TB-012 source policy).
RUN npm ci --registry=http://10.1.1.12:14873/
COPY . .
RUN npm run docs:build

FROM ${NGINX_IMAGE} AS runtime
COPY --from=build /site/docs/.vitepress/dist/ /usr/share/nginx/html/
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
# Check the Nginx configuration and built entrypoint without assuming wget/curl
# is installed in the operator-approved minimal runtime image.
HEALTHCHECK --interval=30s --timeout=3s --retries=3 CMD test -s /usr/share/nginx/html/index.html && nginx -t || exit 1
