import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { buildSubgraphSchema } from "@apollo/subgraph";
import gql from "graphql-tag";

async function startServer() {
  const typeDefs = gql`
    type Pengaduan @key(fields: "id") {
      id: ID!
      judul: String!
      isi: String!
    }

    type Query {
      daftarPengaduan: [Pengaduan]
    }

    type Mutation {
      tambahPengaduan(judul: String!, isi: String!): Pengaduan
    }
  `;

  let data = [
    { id: "1", judul: "Jalan Rusak", isi: "Banyak lubang" }
  ];

  const resolvers = {
    Query: {
      daftarPengaduan: () => data,
    },
    Mutation: {
      tambahPengaduan: (_, { judul, isi }) => {
        const baru = {
          id: String(data.length + 1),
          judul,
          isi,
        };
        data.push(baru);
        return baru;
      },
    },
    Pengaduan: {
      __resolveReference(ref) {
        return data.find((p) => p.id === ref.id);
      },
    },
  };

  const server = new ApolloServer({
    schema: buildSubgraphSchema([{ typeDefs, resolvers }]),
  });

  const { url } = await startStandaloneServer(server, {
    listen: { port: 4001 },
  });

  console.log(`🚀 Pengaduan service ready at ${url}`);
}

startServer();
