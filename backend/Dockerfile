FROM node:20-alpine

WORKDIR /app

COPY package.json ./

RUN npm install

COPY tsconfig.json jest.config.cjs cucumber.js ./
COPY src ./src
COPY test ./test

RUN npm run build

EXPOSE 3000

CMD ["npm", "run", "start"]
