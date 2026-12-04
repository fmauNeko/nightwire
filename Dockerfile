# syntax=docker/dockerfile:1@sha256:572cebbc2b15e6f84c077742952674889cb63cd5e9b80abdffcbe587b6f19183

# The docs (apps/docs), served by unprivileged nginx on port 8080. deploy/kubernetes is a Kustomize
# base for this image.
#
#   docker build --build-arg SITE_URL=https://nyxwire.example.com -t nyxwire .
#   docker run --rm -p 8080:8080 nyxwire

# The build output is static files, so this stage always runs on the build machine's platform: a
# multi-platform build compiles once, and only the nginx stage differs per target platform.
FROM --platform=$BUILDPLATFORM node:26-trixie-slim@sha256:0266f6c9d930c7e62881a56f737231ea23fc02b0e96703da0784a09032f71389 AS build
ENV CI=true ASTRO_TELEMETRY_DISABLED=1
WORKDIR /repo

# Node 25 and later ship without Corepack: install the pnpm version pinned in packageManager.
COPY package.json ./
RUN npm install --global "$(node -p "require('./package.json').packageManager.split('+')[0]")"

# Install from the manifests alone, so a source change reuses this layer. Not `pnpm fetch`: the
# install after it writes command shims without the hoisted packages on NODE_PATH, which is where
# the docs build finds the native binding of Astro's Markdown renderer.
COPY pnpm-lock.yaml pnpm-workspace.yaml ./
COPY --parents packages/*/package.json apps/*/package.json ./
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store \
    pnpm install --frozen-lockfile --store-dir /pnpm/store

COPY tsconfig.base.json ./
COPY packages ./packages
COPY apps ./apps
RUN pnpm build

# The public URL of the docs, for their sitemap and canonical links. Without it the docs build
# without both; Astro rejects an empty URL, so an empty value counts as unset.
ARG SITE_URL
RUN if [ -z "$SITE_URL" ]; then unset SITE_URL; fi && pnpm --filter docs build

FROM nginxinc/nginx-unprivileged:1.30-alpine@sha256:f5116ed4606f3eb015dd4a8e28cb9b351476dc0ad4bc6e9f93b19cec130cdf03
LABEL org.opencontainers.image.title="Nyxwire docs" \
      org.opencontainers.image.description="The Nyxwire design system documentation site" \
      org.opencontainers.image.url="https://github.com/fmauNeko/nyxwire" \
      org.opencontainers.image.source="https://github.com/fmauNeko/nyxwire" \
      org.opencontainers.image.licenses="MIT"
# The entrypoint's config helpers have nothing to do here and cannot write a read-only root
# filesystem anyway; keep their notices out of the logs.
ENV NGINX_ENTRYPOINT_QUIET_LOGS=1
COPY --chmod=644 deploy/nginx.conf /etc/nginx/nginx.conf
COPY --from=build /repo/apps/docs/dist /usr/share/nginx/nyxwire
