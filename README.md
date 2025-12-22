# Project Details

Node Version - 20.11.1

npm i
npm run dev

Server starts at http://localhost:3000/home or http://localhost:3000

# Payload CMS

The project uses Payload CMS for content management.
Admin URL: http://localhost:3000/admin

- Email: test@test.com
- Password: test123
  Use these credentials to log in to the CMS dashboard.

# Creating Pages in Payload CMS

To create and manage pages in Payload CMS:- Navigate to the Pages collection in the CMS dashboard.

- Provide the required slug for the page (this will be the URL path).
- Enter the following details:
- Title
- SEO Meta Title
- Meta Description
- Click on Add Layout and configure the desired layout for the page.
- Save the page.
- Access the newly created page on the frontend by visiting its slug URL, e.g.:

Create .env file at root level. Copy and past all the key and it's value inside this file

http://localhost:3000/<your-slug>

# Environment Variables

This project requires environment variables to be set up.Create a .env file at the root level of your project and add the following keys

DATABASE_URL=mongodb://127.0.0.1/your-database-name
PAYLOAD_SECRET=YOUR_SECRET_HERE
DATABASE_URI=DATABASE_URI
PAYLOAD_URL=PAYLOAD_URL
NEXT_PUBLIC_PAYLOAD_URL=PAYLOAD_URL
