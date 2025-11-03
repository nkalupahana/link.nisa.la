FROM node:24-alpine AS development-dependencies-env
RUN apk update && apk add --no-cache coreutils
COPY . /app
WORKDIR /app
RUN npm ci
RUN npm run build

CMD ["npm", "run", "start"]