import { ApolloServer, gql } from 'apollo-server';
import fs from 'fs';

const typeDefs = gql(fs.readFileSync('./schema.graphql', 'utf8'));

const resolvers = {
  Query: {
    hola: () => "¡Hola desde GraphQL!",
  },
};

const server = new ApolloServer({ typeDefs, resolvers });

server.listen().then(({ url }) => {
  console.log(`🚀 Servidor listo en: ${url}`);
});
