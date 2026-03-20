module.exports = {
  openapi: "3.0.0",
  info: {
    title: "Scalable REST API Assignment",
    version: "1.0.0",
    description:
      "Versioned REST API with JWT authentication, role-based access, task CRUD, and a basic frontend demo.",
  },
  servers: [
    {
      url: "http://localhost:5000/api/v1",
      description: "Local server",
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
    schemas: {
      RegisterRequest: {
        type: "object",
        required: ["name", "email", "password"],
        properties: {
          name: { type: "string", example: "John Doe" },
          email: { type: "string", example: "john@example.com" },
          password: { type: "string", example: "Password123" },
        },
      },
      LoginRequest: {
        type: "object",
        required: ["email", "password"],
        properties: {
          email: { type: "string", example: "john@example.com" },
          password: { type: "string", example: "Password123" },
        },
      },
      TaskRequest: {
        type: "object",
        required: ["title"],
        properties: {
          title: { type: "string", example: "Ship assignment" },
          description: { type: "string", example: "Complete backend APIs" },
          status: {
            type: "string",
            enum: ["todo", "in-progress", "done"],
          },
        },
      },
    },
  },
  paths: {
    "/auth/register": {
      post: {
        summary: "Register a new user",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/RegisterRequest" },
            },
          },
        },
        responses: {
          201: { description: "User registered" },
        },
      },
    },
    "/auth/login": {
      post: {
        summary: "Login a user",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/LoginRequest" },
            },
          },
        },
        responses: {
          200: { description: "Authenticated" },
        },
      },
    },
    "/auth/me": {
      get: {
        summary: "Get current user profile",
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: "Current user" },
        },
      },
    },
    "/tasks": {
      get: {
        summary: "List tasks",
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: "Task list" },
        },
      },
      post: {
        summary: "Create task",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/TaskRequest" },
            },
          },
        },
        responses: {
          201: { description: "Task created" },
        },
      },
    },
    "/tasks/{id}": {
      get: {
        summary: "Get task by id",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          200: { description: "Task found" },
          404: { description: "Task not found" },
        },
      },
      put: {
        summary: "Update task",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/TaskRequest" },
            },
          },
        },
        responses: {
          200: { description: "Task updated" },
        },
      },
      delete: {
        summary: "Delete task",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          200: { description: "Task deleted" },
        },
      },
    },
    "/admin/users": {
      get: {
        summary: "List all users (admin only)",
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: "User list" },
          403: { description: "Forbidden" },
        },
      },
    },
  },
};
