# LaundrAI-Gemini Backend

## Features
- Gemini-powered lost item classifier
- JWT-based user authentication
- MongoDB integration

## Setup
1. Clone or copy this folder
2. Run `npm install`
3. Add your `.env` variables
4. Start the server: `npm start`

## Endpoints
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/classify` (requires Bearer token)

## Example Request
```json
{
  "description": "Lost black hoodie with white stripes"
}