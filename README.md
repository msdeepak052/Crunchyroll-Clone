# 🎌 Crunchyroll - DevOps Practice Project

A minimal anime streaming platform clone built for practicing DevOps workflows with GitLab CI/CD.

## 🏗️ Architecture

- **Frontend**: React app with Nginx (port 3000)
- **Backend**: Node.js/Express API (port 5000)
- **Containerization**: Docker & Docker Compose
- **CI/CD**: GitLab CI/CD pipeline

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose
- Node.js 18+ (for local development)
- GitLab account (for CI/CD)

### Local Development

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd crunchyroll-clone
   ```

2. **Run with Docker Compose**
   ```bash
   docker-compose up --build
   ```

3. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api/anime

### Manual Setup (without Docker)

1. **Install dependencies**
   ```bash
   npm run install-all
   ```

2. **Start backend**
   ```bash
   cd backend
   npm start
   ```

3. **Start frontend** (in new terminal)
   ```bash
   cd frontend
   npm start
   ```

## 🔧 GitLab CI/CD Setup

### 1. Push to GitLab
```bash
git remote add origin <your-gitlab-repo-url>
git push -u origin main
```

### 2. Configure CI/CD Variables

Go to **Settings > CI/CD > Variables** and add:

- `CI_REGISTRY`: GitLab container registry URL (e.g., `registry.gitlab.com`)
- `CI_REGISTRY_USER`: Your GitLab username
- `CI_REGISTRY_PASSWORD`: GitLab access token or password
- `SSH_PRIVATE_KEY`: SSH key for deployment server (optional)
- `DEPLOY_USER`: Username for deployment server (optional)
- `DEPLOY_HOST`: Deployment server IP/hostname (optional)

### 3. Enable GitLab Container Registry

Go to **Settings > General > Visibility** and enable Container Registry.

### 4. Pipeline Stages

The pipeline includes:
- **Test**: Run tests for frontend and backend
- **Build**: Build Docker images and push to registry
- **Deploy**: Deploy to production (manual trigger)

## 📦 Docker Images

Images are built and pushed to GitLab Container Registry:
- `$CI_REGISTRY_IMAGE/backend:latest`
- `$CI_REGISTRY_IMAGE/frontend:latest`

## 🌐 Deployment Options

### Option 1: Docker Compose on VPS

1. SSH into your server
2. Install Docker & Docker Compose
3. Pull images and run:
   ```bash
   docker-compose -f docker-compose.prod.yml up -d
   ```

### Option 2: Kubernetes

Create Kubernetes manifests for deployment, service, and ingress.

### Option 3: Cloud Platforms

- AWS ECS/EKS
- Google Cloud Run/GKE
- Azure Container Instances/AKS

## 🧪 Testing the Pipeline

1. Make a change to the code
2. Commit and push:
   ```bash
   git add .
   git commit -m "Test CI/CD pipeline"
   git push origin main
   ```
3. Check **CI/CD > Pipelines** in GitLab

## 📝 API Endpoints

- `GET /health` - Health check
- `GET /api/anime` - Get all anime
- `GET /api/anime/:id` - Get anime by ID

## 🎯 DevOps Learning Goals

This project helps you practice:
- ✅ Containerization with Docker
- ✅ Multi-stage Docker builds
- ✅ Docker Compose orchestration
- ✅ GitLab CI/CD pipelines
- ✅ Automated testing
- ✅ Container registry management
- ✅ Deployment automation
- ✅ Environment variables management

## 🔐 Security Notes

- Never commit `.env` files
- Use GitLab CI/CD variables for secrets
- Rotate access tokens regularly
- Use SSH keys for deployment

## 📚 Next Steps

- Add database (PostgreSQL)
- Implement user authentication
- Add video streaming functionality
- Set up monitoring (Prometheus/Grafana)
- Configure load balancing
- Add Kubernetes manifests
- Implement blue-green deployment

## 🤝 Contributing

Feel free to fork and experiment with different DevOps practices!

## 📄 License

MIT License - Free to use for learning purposes
