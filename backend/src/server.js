import express from 'express';
const app = express()
const PORT = process.env.PORT | 3000

app.use('/', (req, res) => {
    res.json({message: "Legitiguessr Backend."})
})

app.listen(PORT, () => {
    console.log(`Legitiguessr Listening on Port: ${PORT}`)
})
