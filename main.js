const express = require ('express')
const app = express()
const PORT = 3000
const lista = [
    {cancion: 'El infierno esta encantador'},
    {cancion: 'La razon que te demora'},
    {cancion: 'Amor de contramano'}
]

app.get("/", (req,res) => {
    res.json(lista)
})

app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`)
})