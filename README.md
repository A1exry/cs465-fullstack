Travlr Getaways – Full Stack Web Application

Architecture

This project was built with two different types of frontend. The customer site uses Express with Handlebars templates. These pages are rendered on the server and sent to the browser. This works well for showing trip information in a simple way. The admin side was built as an Angular Single Page Application (SPA). Angular is split into components, services, and routing, which makes the code more organized and allows the page to update without reloading.

The backend uses a NoSQL MongoDB database because it is flexible and can handle data that changes over time. MongoDB also works smoothly with Node.js since both use JSON for data.

Functionality

JSON is different from JavaScript because it is only a format for storing and moving data. In this project, JSON was used to connect the Angular frontend with the Express backend. Angular services send JSON to the API and the backend sends JSON back from MongoDB.

During development I refactored code to make it cleaner and easier to reuse. For example, I created a reusable trip card component and a navbar that could be used across different pages. This helped keep the app consistent and made the code simpler to manage.

Testing

I tested the API endpoints using the browser and Postman. Examples include GET /api/trips, POST /api/trips, and the protected routes for updating and deleting trips. I made sure Angular services displayed the correct data after calling these endpoints. When I added security with JWT authentication, I tested that login worked correctly and that protected routes only worked with a valid token. This helped me understand how methods, endpoints, and security fit together in a full stack application.

Reflection

This course helped me move closer to my professional goals by showing me how to build a full stack application from start to finish. I learned how to create both server rendered pages and an Angular SPA, connect them to a backend API, and add authentication for security.

The skills I gained include working with Node.js, Express, Angular, MongoDB, RESTful APIs, and JWT tokens. I also improved my ability to debug, refactor, and build reusable components. These are all valuable skills that will make me a stronger candidate in the software development field.
