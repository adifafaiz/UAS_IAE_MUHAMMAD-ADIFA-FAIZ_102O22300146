const { gql } = require('apollo-server-express');

module.exports = gql`
  extend type Query {
    daftarPengaduan: [Pengaduan]
  }

  extend type Mutation {
    buatPengaduan(judul: String!, isi: String!): Pengaduan
  }

  type Pengaduan @key(fields: "id") {
    id: ID!
    judul: String
    isi: String
    tanggalDibuat: String
  }
`;
