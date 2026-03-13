const express = require('express');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.render('index');
});

app.post('/greet', (req, res) => {
  const name = req.body.name;
  res.render('greet', { name });
});

app.listen(3000, () => console.log('Server running on port 3000'));