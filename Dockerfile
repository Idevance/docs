# Build the VitePress site, then serve the generated static files with nginx.
# NGINX_IMAGE must be supplied from an approved image source (TB-012).
ARG NGINX_IMAGE
FROM ${NGINX_IMAGE} AS runtime
COPY docs/.vitepress/dist/ /usr/share/nginx/html/
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --retries=3 CMD wget -q -O /dev/null http://127.0.0.1/ || exit 1
