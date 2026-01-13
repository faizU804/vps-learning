import express from 'express';
import cors from 'cors';


const app = express();

app.use(express.json());
// we resovle over cores issues here techniqually and then handle issues insted of changing in frontend vite config.js file by using server proxy and functionality
// app.use(cors())

app.use(cors(
    {
        origin : [
            "http://localhost:5173",
            "http://localhost:5174",
            "http://localhost:3000",
            // add production url for ip here as well
            // add production domains here as well or url which you have then they allow to access your server api 
        ],
        credentials : true,
        methods : ['GET', 'POST'],
        allowedHeaders : ['Content-Type', 'Authorization'],

    }
))



// api routes we do here

app.get('/api/message', (req, res) => {
    res.json({ message: 'Hello from the server!' });
})

const PORT = 4000;


app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})

