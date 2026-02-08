# circuits-web

## Frontend (`apps/frontend/`)

We'll be using a TypeScript + Vite setup 
for little overhead.  
Optionally, we could use Phase or PixiJS for the rendering if we wanna make 
it a little more pretty later.

## Backend (`apps/backend/`)

Our backend will be a small REST API that can be run on a home server later.
We'll be using Node.js and TypeScript as well, so we can have shared types
for the frontend and backend.  
For now, we don't need a database. We can just use a .env file or 
something similar for authorization. We can still add a database later if we
want to extend the functionality of the app.

### Basic Auth

During the development stage, the credential we use don't really matter. The only important thing is that it is correctly configured.  
To do so, create a file called `.env` in the `apps/backend/` directory. We will use the .env file also for basic configuration like the port the 
backend runs on. The file should have the following structure, please only change the values but not the keys. 

```
PORT=3000
BASIC_USER=alice
BASIC_PASS=supersecret
```

If you have to change the strucutre, 
please adapt the documentation here. 

## Shared Code (`shared/`)

Here we will store everything that we want to use in both frontend and backend,
especially shared types. 