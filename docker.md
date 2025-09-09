# How to Use the Docker Image

This document provides instructions on how to pull the Docker image from Docker Hub and run it on your local machine.

## Prerequisites

*   You must have Docker installed on your system.

## Pulling the Image

1.  Open a terminal and pull the image from Docker Hub. Replace `your-dockerhub-username` and `your-repository-name` with the actual Docker Hub username and repository name.

    ```bash
    docker pull your-dockerhub-username/your-repository-name:latest
    ```

## Running the Container

To run the container, you need to map the port and the `uploads` volume.

1.  **Run the container with a timestamp-based folder**:

    ```bash
    docker run -d -p 4000:4000 -v ${PWD}/uploads:/usr/src/app/uploads your-dockerhub-username/your-repository-name:latest
    ```

    This command will start the container in detached mode (`-d`), map port 4000 on your host to port 4000 in the container (`-p 4000:4000`), and map the `uploads` directory in your current working directory to the `/usr/src/app/uploads` directory in the container (`-v ${PWD}/uploads:/usr/src/app/uploads`).

2.  **Run the container with a specific folder name**:

    You can also specify a folder name for the uploads by passing the `f` query parameter in the URL when you access the application. For example, to upload files to a folder named `my-custom-folder`, you would access the application at `http://localhost:4000/?f=my-custom-folder`.

## Accessing the Application

Once the container is running, you can access the application in your web browser at `http://localhost:4000`.