import cors from 'cors';

const corsOptions = {
   origin: [
      'http://localhost:4200', 
      'http://localhost:10000',
      'https://bc3b1dbc7c9f.ngrok-free.app',
      'https://frontend-si.onrender.com',

   ],
   credentials: true,
   allowed_methods: [
      'GET', 
      'POST', 
      'PUT', 
      'DELETE',
      'OPTIONS',
      'PATCH'
   ],
   allowed_headers: [
      'Content-Type',
      'Authorization',
      'X-Requested-With',
      'Accept',
      'cache-control',
      'Cache-Control',
      'ngrok-skip-browser-warning'
   ]
};

export default cors(corsOptions);
