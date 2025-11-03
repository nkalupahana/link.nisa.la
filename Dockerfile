FROM node:24-alpine AS development-dependencies-env
RUN apk update && apk add --no-cache coreutils
COPY . /app
WORKDIR /app
RUN npm ci

FROM node:24-alpine AS production-dependencies-env
COPY ./package.json package-lock.json /app/
WORKDIR /app
RUN npm ci --omit=dev

FROM node:24-alpine AS build-env
COPY . /app/
COPY --from=development-dependencies-env /app/node_modules /app/node_modules
WORKDIR /app
RUN npm run build

FROM node:24-alpine
COPY --from=build-env /app /app/
WORKDIR /app
CMD ["npm", "run", "start"]