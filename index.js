const express = require('express');
const app = express();
app.set('view engine', 'ejs');
app.use(express.urlencoded({extended: true}));

app.get('/form',(req,res) => {
    res.render('form');
});

app.get('/',(req,res) => {
    res.render('intro');
});

app.post('/submit',(req,res) => {
    res.render('submit',{fullName : req.body.fullname, email : req.body.email, age : req.body.age, favColor : req.body.favColor});
});

app.listen(8000,() => {
    console.log("Server is running in the port 8000.");
});