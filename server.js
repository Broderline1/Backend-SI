import express from 'express';
import cors from './src/config/cors.js';
import dotenv from 'dotenv';
import rateLimiter from 'express-rate-limit';
dotenv.config();

// DB
import sequelize from './src/config/database.js';

// Rutas
import authRoutes from './src/routes/auth.routes.js';
import protectedRoutes from './src/routes/protected.routes.js';
import usersRoutes from './src/routes/users.routes.js';

// Swagger modularizado
import { swaggerDocs } from './src/swagger/swagger.routes.js';

const app = express();

const limiter = rateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
});

app.use(limiter);
app.use(cors);
app.use(express.json());

// Swagger
swaggerDocs(app);

// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/protected', protectedRoutes);
app.use('/api/users', usersRoutes);

// Default
app.get('/', (req, res) => res.redirect('/api-docs'));

const start = async () => {
  try {
    await sequelize.authenticate();
    console.log('DB conectada');

    await sequelize.sync({ alter: true });

    app.listen(process.env.PORT || 10000, () =>
      console.log(`Server corriendo en el puerto ${process.env.SURL}`)
    );
  } catch (err) {
    console.error(err);
  }
};

start();
