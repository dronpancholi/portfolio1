
# Dron Pancholi - AI & ML Portfolio

This is the source code for Dron Pancholi's personal portfolio website, built with React, Tailwind CSS, and Framer Motion.

## Project Structure

- `index.html`: The main HTML file.
- `index.tsx`: The entry point for the React application.
- `App.tsx`: The main application component that assembles all sections.
- `components/`: This directory contains all the React components for different sections of the page (Header, Hero, etc.).
- `assets/`: Contains static assets like images.

## Local Development

1.  **Serve the directory:** Since this project uses no build tools and relies on browser-native ES Modules and CDNs, you can run it with any simple local HTTP server.
    -   If you have Python 3: `python -m http.server`
    -   If you have Node.js and `serve` installed (`npm install -g serve`): `serve .`
2.  Open your browser to the URL provided by the server (e.g., `http://localhost:8000`).

## Deployment

This project is optimized for easy deployment on static hosting platforms like Vercel or Netlify.

### Vercel

1.  Push your code to a GitHub, GitLab, or Bitbucket repository.
2.  Go to your Vercel dashboard and click "Add New... -> Project".
3.  Import the repository you just pushed.
4.  Vercel will likely detect it as a static site. You don't need to specify a build command or output directory.
5.  Click "Deploy". Your site will be live in a few moments.

### Netlify

1.  Push your code to a GitHub, GitLab, or Bitbucket repository.
2.  Go to your Netlify dashboard and click "Add new site -> Import an existing project".
3.  Connect to your Git provider and select the repository.
4.  Deployment settings:
    -   **Build command:** Leave this blank.
    -   **Publish directory:** Leave this as the root directory (`.`). Netlify will find the `index.html`.
5.  Click "Deploy site".

### Contact Form on Netlify

The contact form in `components/Contact.tsx` is pre-configured for Netlify Forms. After deploying, Netlify will automatically detect the `data-netlify="true"` attribute on the form and start collecting submissions for you. You can view them in your Netlify site dashboard under the "Forms" tab.
