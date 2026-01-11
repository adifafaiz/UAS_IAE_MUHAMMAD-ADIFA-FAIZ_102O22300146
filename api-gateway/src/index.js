const { ApolloServer } = require('@apollo/server');
const { ApolloGateway } = require('@apollo/gateway');
const express = require('express');
const { expressMiddleware } = require('@apollo/server/express4');

const gateway = new ApolloGateway({
  serviceList: [
    { name: 'auth', url: 'http://auth-service:4001/graphql' },
    { name: 'user', url: 'http://user-service:4002/graphql' },
    { name: 'pengaduan', url: 'http://pengaduan-service:4003/graphql' },
    { name: 'notifikasi', url: 'http://notifikasi-service:4004/graphql' },
    { name: 'laporan', url: 'http://laporan-service:4005/graphql' }
  ]
});

async function start() {
  const server = new ApolloServer({ gateway });
  await server.start();

  const app = express();
  app.use('/graphql', express.json(), expressMiddleware(server));
  app.listen(4000);
}

start();
