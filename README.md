# JS API User Dashboard

A responsive vanilla JavaScript dashboard that fetches and displays user directory cards from the JSONPlaceholder `/users` API. Users can search in real time by name or email, filter results by city, and rely on cached data for faster reloads.

## Features
- 300ms debounced search filter
- city filter dropdown 
- `localStorage` caching with automatic expiration
- loading/error/empty with Retry button

## How to Run
- Clone the repo
- open the `index.html` using a local server like VS Code Live Server