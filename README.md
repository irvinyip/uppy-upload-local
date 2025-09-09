# Simple Uppy Upload to Local File System

This is a simple web application that demonstrates how to use Uppy to upload files to a local file system using a Node.js backend.

## Features

*   File uploads using [Uppy](https://uppy.io/).
*   Backend powered by Node.js and Express.
*   Containerized with Docker.
*   Dynamic folder creation for uploads based on a timestamp or a user-provided folder name.

## How to Build and Run

This application is designed to be run with Docker and Docker Compose.

1.  **Prerequisites**: Make sure you have Docker and Docker Compose installed on your system.

2.  **Build and Run**: Open a terminal in the project root and run the following command:

    ```bash
    docker-compose up -d --build
    ```

    This command will build the Docker image and start the container in detached mode.

3.  **Access the Application**: Once the container is running, you can access the application in your web browser at `http://localhost:4000`.

## File Storage

Files are uploaded to the `uploads` directory within the project. The `docker-compose.yml` file is configured to map this directory to the `uploads` directory on your host machine, so the uploaded files will persist even if the container is removed.

## Credit and Thanks

This project uses the following open-source software:

*   **Uppy**: A sleek, modular file uploader for the web. A big thanks to the Uppy team for creating such a great tool! You can find more information about Uppy at [https://uppy.io/](https://uppy.io/).
*   **Node.js**: A JavaScript runtime built on Chrome's V8 JavaScript engine.
*   **Express**: A fast, unopinionated, minimalist web framework for Node.js.
*   **Vue.js**: The Progressive JavaScript Framework.