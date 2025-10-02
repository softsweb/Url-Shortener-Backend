# URL Shortener Backend
> 🎥 **This project was built in my YouTube video:** [I Built a URL Shortener in 12 Minutes (AI Powered)](https://youtu.be/2Ws_MppMEV8)
> 
> Watch the complete build and deployment process on YouTube!

A robust Node.js backend service for a URL shortener, featuring a REST API, MariaDB integration, and secure API key authentication.

## 🚀 Features

- **RESTful API**: Clean endpoints for URL management
- **MariaDB Integration**: Persistent data storage with proper migrations
- **API Key Authentication**: Simple security middleware
- **Docker Ready**: Complete containerization with database
- **Automated Migrations**: Schema updates on container start
- **Traefik Ready**: Reverse proxy configuration included

## 📡 API Endpoints

## ⚡ Quick Start
- git clone https://github.com/softsweb/Url-Shortener-Backend.git
- cd url-shortener-backend
- cp .env.example .env
- Add your api key in .env
- Add the subdomain in docker-compose.yml
- Run docker compose up -d

### Shorten a URL
```http
POST /shorten
Content-Type: application/json
X-API-Key: your-api-key-here

{
  "url": "https://example.com/very-long-url"
}
```


### Retrieve a URL
```http
GET /:code
```

**🔗 Related Projects**

[URL Shortener Frontend](https://github.com/softsweb/Url-Shortener-Frontend.git) - AI-generated web interface

[YouTube Tutorial](https://youtu.be/2Ws_MppMEV8) - Watch how I built this!

