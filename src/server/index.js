import express, { response } from 'express';
import cors from 'cors';
import fs from 'fs';
import { json } from 'stream/consumers';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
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

app.get('/api/guitarists/:id', (req, res) => {
  try {
    const rawData = fs.readFileSync('./guitarists.json', 'utf-8');
    const guitarists = JSON.parse(rawData);
    const id = parseInt(req.params.id, 10);
    const guitarist = guitarists.find(item => item.id === id);
    if (!guitarist) {
      return res.status(404).json({ message: 'нема того гітариста' });
    }
    
    res.status(200).json(guitarist);
  } catch (err) {
    res.status(500).json({ message: 'Гітариста не знайдено' });
  }
});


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

/*
app.post('/api/login',(req,res) =>{
  try{
    const {email,password} = req.body
    if (!email || !password || password.length<3){
    return res.status(400).json({
      message:"короче в тебе чувак пароль чота говняний вать пошшта"
    })}
    res.status(200).json({email, token: 'fake-jwt-token' })
  }
  catch(err){
    res.status(500).json({message:`певна помилк ${err.message}`})
  }
})
*/

app.listen(PORT, () => {
  console.log(`Сервер запущено: http://localhost:${PORT}`);
});
/*
app.post('api/guitarists',(req,res)=>{
  try{
    const {name,genre} = req.body
    if(!name ||!genre ){
      return res.status(400).json(
        {message:"шось не так з ім'ям або жвнром"}
    )}
    res.status(201).json({
      name,genre, 
      message: "всьо чотко"
    })
  }
  catch (err){
    res.status(500).json({
      message:'шось певно з сервером('
    })
  }
})
  */