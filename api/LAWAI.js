/**
 * Vercel Serverless Function (Node.js)
 * * This API endpoint loads the Torkin Manes configuration data internally
 * and returns a structured response, confirming the configuration works.
 * * To deploy, save this file as 'api/index.js' in your project.
 */

export default function handler(request, response) {
  // 1. Define the specific configuration object inside the handler
  const config = {
    "businessName": "Torkin Manes",
    "greeting": "Welcome to Torkin Manes, a premier business and litigation law firm dedicated to securing your success. How may I assist you with your legal needs today?",
    "industry": "Legal Services / Full-Service Business and Litigation Law Firm",
    "keyPainPoint": "Clients requiring practical, smart, and cost-effective legal counsel and superior client service for complex business and litigation matters.",
    "primaryService": "Providing full-service business and litigation legal counsel to individuals, public and private companies, and independent business owners.",
    "responseTone": "Professional and Results-Oriented"
  };

  // 2. Set the response status and headers
  response.setHeader('Content-Type', 'application/json');

  // 3. Construct a clear message using the data
  const statusMessage = `${config.greeting} (Tone: ${config.responseTone})`;
  
  // 4. Send the structured JSON response
  response.status(200).json({
    status: "online",
    message: statusMessage,
    businessDetails: {
      name: config.businessName,
      industry: config.industry,
      primaryService: config.primaryService
    },
    // Include the full configuration just for verification purposes
    fullConfig: config 
  });
}