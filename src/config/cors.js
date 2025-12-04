import cors from 'cors';

const corsOptions = {
   origin: [
      'http://localhost:4200', 
      'http://localhost:8080',
      'https://e8042fa1d039.ngrok-free.app',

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
