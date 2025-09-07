// Global imports
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

// Types
import { typeDefs } from "./schema.js";

// Resolvers
import { resolvers } from "./resolvers.js";

// Server setup
const server = new ApolloServer({
  // typeDefs -- Definitions of types of data
  typeDefs,
  // resolvers -- Functions to fetch the data for each type
  resolvers
});

const { url } = await startStandaloneServer(server, {
  listen: {
    port: 4000
  },
});

console.log(`🚀 Server ready at url: ${url}`);
