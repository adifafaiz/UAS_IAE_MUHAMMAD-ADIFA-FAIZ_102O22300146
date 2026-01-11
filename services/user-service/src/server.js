import { ApolloServer } from '@apollo/server'
import { startStandaloneServer } from '@apollo/server/standalone'
import { buildSubgraphSchema } from '@apollo/subgraph'
import gql from 'graphql-tag'

const typeDefs = gql`
  type User @key(fields: "id") {
    id: ID!
    nama: String!
    email: String!
  }

  type Query {
    daftarUser: [User]
  }
`

const dataUser = [
  { id: '1', nama: 'Andi', email: 'andi@mail.com' },
  { id: '2', nama: 'Budi', email: 'budi@mail.com' }
]

const resolvers = {
  Query: {
    daftarUser: () => dataUser
  },
  User: {
    __resolveReference(ref) {
      return dataUser.find(u => u.id === ref.id)
    }
  }
}

async function start() {
  const server = new ApolloServer({
    schema: buildSubgraphSchema([{ typeDefs, resolvers }])
  })

  const { url } = await startStandaloneServer(server, {
    listen: { port: 4002 }
  })

  console.log(`🚀 User service ready at ${url}`)
}

start()
