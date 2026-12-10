# Stage 1: Use ligthweight, security-hardened Nginx Alpine base image
FROM nginx:1.27-alpine

# Metadata labels for image identification and maintainablity
LABEL maintainer="Mridul Sharma"
LABEL project="SupportOps-K8s"
LABEL version="1.0"

# Remove default Nginx static welcome page files
RUN rm -rf /usr/share/nginx/html/*

# Copy our custom SupportOps dashboard files into Nginx web root
COPY index.html /usr/share/nginx/html/
COPY style.css /usr/share/nginx/html/
COPY script.js /usr/share/nginx/html/

#Expose HTTP port 80 for web traffic
EXPOSE 80

# Start Nginx in the foreground so the container stays alive 
CMD ["nginx", "-g", "daemon off;"]
