FROM node:18.10.0 
WORKDIR /app
COPY package.json .
RUN npm install
COPY . . 
EXPOSE 3000
CMD ["npx", "ng", "serve", "--host", "0.0.0.0", "--port", "3000"]