FROM node:26.15.1-trixie-slim@sha256:a74d637856659a6f5bb7e8e815a0c9c0be1901711ae0d0279c1e8a53e8d0c27e
ARG PLAYWRIGHT_VERSION
ARG PNPM_VERSION
ARG SYSTEM_FONT_SHA256=eb6719dd4af0ab4c25e9f14b17d4ea2456a4e83d296f4ec13e2bf21002e21ae3
ENV CI=1 PLAYWRIGHT_BROWSERS_PATH=/browsers STORYBOOK_DISABLE_TELEMETRY=1 ASTRO_TELEMETRY_DISABLED=1
RUN npm install --global pnpm@${PNPM_VERSION} playwright@${PLAYWRIGHT_VERSION} && playwright install --with-deps --only-shell chromium
ARG PACKAGE
COPY ${PACKAGE}/visual/fonts.conf /etc/fonts/local.conf
RUN find /usr/share/fonts -type f -not -path '*/liberation/*' -delete && fc-cache -f && cat /usr/share/fonts/truetype/liberation/*.ttf | sha256sum | grep "^${SYSTEM_FONT_SHA256} " && fc-match system-ui | grep "Liberation Sans" && fc-match sans-serif | grep "Liberation Sans" && fc-match monospace | grep "Liberation Mono"
WORKDIR /work
COPY pnpm-lock.yaml pnpm-workspace.yaml .npmrc package.json ./
RUN pnpm fetch
COPY . .
RUN pnpm install --frozen-lockfile --offline && pnpm --filter "{./${PACKAGE}}^..." --fail-if-no-match run build
WORKDIR /work/${PACKAGE}
