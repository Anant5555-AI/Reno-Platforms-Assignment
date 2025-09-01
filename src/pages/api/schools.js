import { getConnection } from "../../lib/db";
import multer from "multer";
import path from "path";
import { NextApiRequest, NextApiResponse } from 'next';


const upload = multer({
  storage: multer.diskStorage({
    destination: './public/schoolImages',
    filename: (req, file, cb) => {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
      cb(null, 'school-' + uniqueSuffix + path.extname(file.originalname));
    },
  }),
  limits: { fileSize: 5 * 1024 * 1024 }, 
});


const runMiddleware = (req, res, fn) => {
  return new Promise((resolve, reject) => {
    fn(req, res, (result) => {
      if (result instanceof Error) {
        return reject(result);
      }
      return resolve(result);
    });
  });
};

export const config = {
  api: {
    bodyParser: false, 
  },
};

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const connection = await getConnection();
      const [rows] = await connection.execute('SELECT * FROM `schools`');
      connection.release();
      
      
      const schools = rows.map(row => ({
        id: row.id,
        name: row.name,
        address: row.address,
        city: row.city,
        state: row.state,
        contact: row.contact,
        image: row.image || null,
        email_id: row.email_id
      }));
      
      res.status(200).json(schools);
    } catch (error) {
      console.error('Error fetching schools:', error);
      res.status(500).json({ 
        error: 'Failed to fetch schools',
        details: error.message 
      });
    }
  } 
  else if (req.method === 'POST') {
    try {
      
      await runMiddleware(req, res, upload.single('image'));
      
      const { name, address, city, state, contact, email_id } = req.body;
      const imagePath = req.file ? "/schoolImages/" + req.file.filename : null;

      const connection = await getConnection();
      await connection.execute(
        `INSERT INTO schools (name, address, city, state, contact, image, email_id) 
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [name, address, city, state, contact, imagePath, email_id]
      );
      connection.release();
      
      res.status(200).json({ message: 'School added successfully!' });
    } catch (error) {
      console.error('Error adding school:', error);
      res.status(500).json({ 
        error: 'Failed to add school',
        details: error.message 
      });
    }
  } 
  else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
