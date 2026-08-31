// imports
const express = require("express") //importing express package
const app = express() // creates a express application
const resturaunts = require('./data') //importing data.js file

app.use(express.static('public')); //all static files are in the public folder

// Routes go here
app.get('/',(req,res)=>{
    res.render('homepage.ejs')
})

app.get('/restaurants',(req,res)=>{
    res.render('all-resturaunts.ejs', {resturaunts : resturaunts})
})

app.get('/restaurants/:rID',(req,res)=>{
    console.log(req.params.rID)
    const foundResturaunt = resturaunts.find((resturaunt)=>{
        return resturaunt.id === Number(req.params.rID)
    })
    res.render('resturaunts-details.ejs', {resturaunts: foundResturaunt})
}) 



app.listen(3000,()=>{
    console.log('App is Running')
}) // listen on port 3000
