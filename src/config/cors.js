import cors from 'cors';

const corsOptions = {
  origin: [
    'http://localhost:4200',
    'http://localhost:10000',
    'https://bc3b1dbc7c9f.ngrok-free.app',
    'https://frontend-si.onrender.com',
  ],
  credentials: true,
  methods: [
    'GET',
    'POST',
    'PUT',
    'DELETE',
    'OPTIONS',
    'PATCH'
  ],
  allowedHeaders: [
    'Content-Type',
    'Authorization',
    'X-Requested-With',
    'Accept',
    'cache-control',
    'Cache-Control',
    'ngrok-skip-browser-warning'
  ],
  preflightContinue: false,
  optionsSuccessStatus: 200 // evita problemas con ciertas plataformas
};

export default cors(corsOptions);