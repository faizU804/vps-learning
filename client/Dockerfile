# build stage for react to its build which is basically html css file 
FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

# production build of html css files which is static files

FROM node:22-alpine

WORKDIR /app
RUN npm i -g serve

ENV PATH="usr/local/bin:$PATH"
COPY --from=build /app/dist ./dist

EXPOSE 3000

CMD [ "serve", "-s", "dist","-l", "3000"]
