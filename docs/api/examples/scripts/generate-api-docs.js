// generate-api-docs.js

const express = require("express");
const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

// Swagger definition
const options = {
  definition: {
    openapi: "3.0.6",
    info: {
      title: "Sample API",
      version: "1.0.0",
      description: "API documentation generated with swagger-jsdoc and swagger-ui-express",
    },
    servers: [
      {
        url: "http://localhost:3000/api",
        description: "Local development server",
      },
    ],
  },
  apis: ["./routes/*.js", "./openapi.yaml"], // You can point to your YAML file and/or JSDoc comments in routes
};

const swaggerSpec = swaggerJsdoc(options);

const app = express();

// Serve Swagger docs
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Basic route
app.get("/", (req, res) => {
  res.send("Welcome to the API. Visit /api-docs for documentation.");
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(` Server running at http://localhost:${PORT}`);
  console.log(` API Docs available at http://localhost:${PORT}/api-docs`);
});

// Steps to run:
// Install dependencies:
// `npm install express swagger-jsdoc swagger-ui-express`
// Save the script as `generate-api-docs.js`.
// Run the server:
// `node generate-api-docs.js`
// Open `http://localhost:3000/api-docs` in your browser to see Swagger UI.