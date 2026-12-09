import express from 'express';
import cors from 'cors';
import fs from 'fs';

const app = express();
const PORT = process.env.PORT || 5000;

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'https://riff-link-tawny.vercel.app');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

app.use(express.json());


app.get('/api/guitarists', (req, res) => {
  try {
    const rawData = fs.readFileSync('./guitarists.json', 'utf-8');
    const guitarists = JSON.parse(rawData);
    res.status(200).json(guitarists);
  } catch (error) {
    res.status(500).json({ message: 'Помилка читання бази гітаристів' });
  }
});

app.get('/api/guitarists/:id' , (req,res)=>{
    try{
        const rawData = fs.readFileSync('./guitarists.json', 'utf-8');
        const guitarists = JSON.parse(rawData);
        const id = parseInt(req.params.id,10)
        const guitarist = guitarists.find(item => item.id === id)
        if(!guitarist){
            return res.status(404).json({message:'нема того гітариста'})
        }
        
        res.status(200).json(guitarist);
    }
    catch(err){
        res.status(500).json({ message: 'Гітариста не знайдено' });
        
    }
})


app.post('/api/login', (req, res) => {
  const { email, password } = req.body;


  if (!email || !password || password.length < 4) {
    return res.status(400).json({ 
      message: 'Введіть коректний email та пароль (мінімум 4 символи)' 
    });
  }


  res.status(200).json({
    user: { email },
    token: `riff-token-${Date.now()}`
  });
});

app.listen(PORT, () => {
  console.log(`Сервер запущено: http://localhost:${PORT}`);
});