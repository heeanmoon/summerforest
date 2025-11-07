import fs from 'fs';
import path from 'path';
import formidable from 'formidable';

export const config = {
  api: {
    bodyParser: false,
  },
};

export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const uploadDir = path.join(process.cwd(), 'public', 'uploads');
  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

  const form = formidable({ multiples: false, uploadDir, keepExtensions: true });

  form.parse(req, (err, fields, files) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Upload failed' });
    }
    // Handle different shapes depending on formidable version
    let file = files.file;
    if (!file) {
      // try first key
      const keys = Object.keys(files || {});
      file = keys.length ? files[keys[0]] : null;
    }
    if (Array.isArray(file)) file = file[0];
    if (!file) return res.status(400).json({ error: 'No file uploaded' });

    const filename = path.basename(file.filepath || file.path || file.newFilename || file.originalFilename);
    const url = `/uploads/${filename}`;
    return res.status(200).json({ url });
  });
}
