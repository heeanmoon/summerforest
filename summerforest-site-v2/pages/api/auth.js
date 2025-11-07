export default function handler(req, res){
  if (req.method !== 'POST') return res.status(405).end();
  const { password } = req.body;
  const correct = process.env.ADMIN_PASSWORD || '';
  if (password === correct){
    const token = process.env.ADMIN_TOKEN || 'summerforest-token';
    return res.status(200).json({ token });
  }
  return res.status(401).json({ error: 'Invalid password' });
}
