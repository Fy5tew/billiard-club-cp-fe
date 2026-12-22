#!/bin/sh

# Substitute environment variables in nginx config template
envsubst "\$VITE_API_BASE_PATH \$VITE_API_REQUEST_TIMEOUT \$VITE_API_REQUEST_STALE_TIME \$VITE_API_REQUEST_RETRIES \$VITE_SHOW_VERSIONS" < /etc/nginx/templates/nginx.conf.template > /etc/nginx/nginx.conf

# Start nginx
exec nginx -g "daemon off;" 
