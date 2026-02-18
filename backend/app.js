import express from 'express'
const app = express()
import connectDb from './config/db.js'
const port = 3000
import UserRoutes from './routes/userRoutes.js'
import AdminRoutes from './routes/adminRoutes.js'
connectDb()

app.use('/api/users',UserRoutes)
app.use('/api/admin',AdminRoutes)


app.listen(port,()=>console.log(`app running on ${port}`))