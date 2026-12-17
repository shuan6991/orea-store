import 'dotenv/config'
import app from '../app.js'

const PORT = process.env.PORT

app.listen(PORT, ()=>{
    console.log(`El server esta escuchando por el puerto ${PORT}`)
})