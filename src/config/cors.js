import cors from 'cors';

const corsOptions = {
   origin: [
      'http://localhost:4200', 
      'http://localhost:10000',
      'https://bc3b1dbc7c9f.ngrok-free.app',
   ],
   methods: [
      'GET', 
      'POST', 
      'PUT', 
      'DELETE'
   ],
   credentials: true,
};

export default cors(corsOptions);
