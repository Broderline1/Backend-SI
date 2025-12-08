import swaggerJsdoc from 'swagger-jsdoc';

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Proyecto CAFA',
      version: '1.0.0',
      description: 'Documentación de la API del proyecto final',
    },
    security: [
      {
        bearerAuth: [],  // Definición de seguridad
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    servers: [
      { url: 'http://localhost:10000' }
    ],
    tags: [
      {
        name: 'Auth',
        description: 'Rutas de autenticación',
      },
    ]
  },
  apis: ['./src/routes/*.js', './src/controllers/*.js'], 
};

export const swaggerSpecs = swaggerJsdoc(swaggerOptions);
