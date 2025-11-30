import swaggerUi from 'swagger-ui-express';
import { swaggerSpecs } from './swagger.config.js';

export const swaggerDocs = (app) => {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));
};