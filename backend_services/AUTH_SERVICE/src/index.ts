import express, { Application, Request, Response } from 'express';
import router from './router/router';
const app: Application = express();


// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use(router);


// Health Check
app.get('/health', (req: Request, res: Response) => {
  res.status(200).send('OK');
});


// Listen
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
