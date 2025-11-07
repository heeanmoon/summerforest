import fs from 'fs';
import path from 'path';

const dataPath = path.join(process.cwd(), 'data', 'projects.json');

function readData(){
  try{
    const raw = fs.readFileSync(dataPath, 'utf-8');
    return JSON.parse(raw);
  }catch(e){
    return [];
  }
}

function writeData(data){
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2), 'utf-8');
}

export default function handler(req, res){
  const token = req.headers['x-admin-token'] || '';
  const validToken = process.env.ADMIN_TOKEN || 'summerforest-token';

  if (req.method === 'GET') {
    const data = readData();
    return res.status(200).json(data);
  }

  if (token !== validToken) return res.status(401).json({ error: 'Unauthorized' });

  if (req.method === 'POST'){
    const body = req.body;
    const data = readData();
    const nextId = data.length ? Math.max(...data.map(d=>d.id))+1 : 1;
    const item = { id: nextId, title: body.title||'', description: body.description||'', year: body.year||'', image: body.image||'' };
    data.push(item);
    writeData(data);
    return res.status(201).json(item);
  }

  if (req.method === 'PUT'){
    const body = req.body;
    const data = readData();
    const idx = data.findIndex(d=>d.id === body.id);
    if (idx === -1) return res.status(404).json({ error: 'Not found' });
    data[idx] = { ...data[idx], title: body.title, description: body.description, year: body.year, image: body.image };
    writeData(data);
    return res.status(200).json(data[idx]);
  }

  if (req.method === 'DELETE'){
    const body = req.body;
    let data = readData();
    data = data.filter(d=>d.id !== body.id);
    writeData(data);
    return res.status(200).json({ success: true });
  }

  res.status(405).end();
}
