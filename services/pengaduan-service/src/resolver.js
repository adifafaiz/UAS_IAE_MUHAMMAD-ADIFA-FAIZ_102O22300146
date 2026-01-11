const { v4: uuid } = require('uuid');

module.exports = {
  Query: {
    daftarPengaduan: async (_, __, { db, redis }) => {
      const cache = await redis.get('pengaduan');
      if (cache) return JSON.parse(cache);

      const [rows] = await db.query('SELECT * FROM pengaduan');
      await redis.set('pengaduan', JSON.stringify(rows), 'EX', 60);
      return rows;
    }
  },

  Mutation: {
    buatPengaduan: async (_, args, { db, channel }) => {
      const id = uuid();
      await db.query(
        'INSERT INTO pengaduan (id, judul, isi) VALUES (?, ?, ?)',
        [id, args.judul, args.isi]
      );

      channel.sendToQueue(
        'pengaduan_event',
        Buffer.from(JSON.stringify({ event: 'PENGADUAN_BARU', id }))
      );

      return { id, ...args };
    }
  }
};
