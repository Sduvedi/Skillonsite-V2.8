export default async function handler(req, res) {
  const query = req.body.query || '';
  const cache = {
    'query { providers }': JSON.stringify([{ id: '1', name: 'John' }, { id: '2', name: 'Priya' }])
  };
  res.status(200).json({ data: cache[query] ? JSON.parse(cache[query]) : null });
}