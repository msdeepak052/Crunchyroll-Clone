# Kubernetes Deployment Guide

This directory contains Kubernetes manifests for deploying the Crunchyroll application.

## Prerequisites

- Kubernetes cluster (v1.19+)
- kubectl configured
- NGINX Ingress Controller installed
- cert-manager (optional, for SSL/TLS)
- Docker images pushed to GitLab Container Registry

## Quick Start

### 1. Update Image References

Edit the deployment files and replace `your-username` with your GitLab username:
- `k8s/backend-deployment.yaml`
- `k8s/frontend-deployment.yaml`

```yaml
image: registry.gitlab.com/YOUR-USERNAME/crunchyroll/backend:latest
image: registry.gitlab.com/YOUR-USERNAME/crunchyroll/frontend:latest
```

### 2. Update Ingress Host

Edit `k8s/ingress.yaml` and replace `crunchyroll.yourdomain.com` with your actual domain.

### 3. Create GitLab Registry Secret

Create a secret for pulling images from GitLab Container Registry:

```bash
kubectl create secret docker-registry gitlab-registry \
  --docker-server=registry.gitlab.com \
  --docker-username=YOUR_GITLAB_USERNAME \
  --docker-password=YOUR_GITLAB_TOKEN \
  --docker-email=YOUR_EMAIL \
  --namespace=crunchyroll
```

Then add to deployments:
```yaml
spec:
  imagePullSecrets:
  - name: gitlab-registry
```

### 4. Deploy to Kubernetes

Apply all manifests:

```bash
# Create namespace
kubectl apply -f k8s/namespace.yaml

# Deploy backend
kubectl apply -f k8s/backend-deployment.yaml
kubectl apply -f k8s/backend-service.yaml

# Deploy frontend
kubectl apply -f k8s/frontend-deployment.yaml
kubectl apply -f k8s/frontend-service.yaml

# Deploy ConfigMap
kubectl apply -f k8s/configmap.yaml

# Deploy Ingress
kubectl apply -f k8s/ingress.yaml

# Deploy HPA (optional)
kubectl apply -f k8s/hpa.yaml
```

Or deploy everything at once:
```bash
kubectl apply -f k8s/
```

Or using Kustomize:
```bash
kubectl apply -k k8s/
```

## Install NGINX Ingress Controller

If you don't have NGINX Ingress Controller installed:

```bash
kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/controller-v1.8.1/deploy/static/provider/cloud/deploy.yaml
```

For Minikube:
```bash
minikube addons enable ingress
```

## Install cert-manager (Optional - for SSL/TLS)

```bash
kubectl apply -f https://github.com/cert-manager/cert-manager/releases/download/v1.13.0/cert-manager.yaml
```

Create ClusterIssuer for Let's Encrypt:

```bash
cat <<EOF | kubectl apply -f -
apiVersion: cert-manager.io/v1
kind: ClusterIssuer
metadata:
  name: letsencrypt-prod
spec:
  acme:
    server: https://acme-v02.api.letsencrypt.org/directory
    email: your-email@example.com
    privateKeySecretRef:
      name: letsencrypt-prod
    solvers:
    - http01:
        ingress:
          class: nginx
EOF
```

## Verify Deployment

Check all resources:

```bash
# Check namespace
kubectl get ns crunchyroll

# Check pods
kubectl get pods -n crunchyroll

# Check services
kubectl get svc -n crunchyroll

# Check ingress
kubectl get ingress -n crunchyroll

# Check HPA
kubectl get hpa -n crunchyroll
```

View logs:

```bash
# Backend logs
kubectl logs -f deployment/backend -n crunchyroll

# Frontend logs
kubectl logs -f deployment/frontend -n crunchyroll
```

## Access the Application

### Using Ingress (Production)

Access via your domain: `http://crunchyroll.yourdomain.com`

### Using Port Forward (Testing)

```bash
# Frontend
kubectl port-forward -n crunchyroll svc/frontend 8080:80

# Backend
kubectl port-forward -n crunchyroll svc/backend 5000:5000
```

Then access:
- Frontend: http://localhost:8080
- Backend API: http://localhost:5000/api/anime

### Using LoadBalancer (Cloud)

Change service type to LoadBalancer:

```bash
kubectl patch svc frontend -n crunchyroll -p '{"spec": {"type": "LoadBalancer"}}'
```

Get external IP:
```bash
kubectl get svc frontend -n crunchyroll
```

## Scaling

### Manual Scaling

```bash
# Scale backend
kubectl scale deployment backend -n crunchyroll --replicas=5

# Scale frontend
kubectl scale deployment frontend -n crunchyroll --replicas=5
```

### Auto Scaling (HPA)

HPA is already configured in `hpa.yaml`. It will automatically scale based on CPU and memory usage.

View HPA status:
```bash
kubectl get hpa -n crunchyroll
kubectl describe hpa backend-hpa -n crunchyroll
```

## Update Deployment

### Rolling Update

```bash
# Update backend image
kubectl set image deployment/backend backend=registry.gitlab.com/your-username/crunchyroll/backend:v2 -n crunchyroll

# Update frontend image
kubectl set image deployment/frontend frontend=registry.gitlab.com/your-username/crunchyroll/frontend:v2 -n crunchyroll
```

### Rollback

```bash
# Rollback backend
kubectl rollout undo deployment/backend -n crunchyroll

# Rollback frontend
kubectl rollout undo deployment/frontend -n crunchyroll
```

## Monitoring

### Check Deployment Status

```bash
kubectl rollout status deployment/backend -n crunchyroll
kubectl rollout status deployment/frontend -n crunchyroll
```

### View Events

```bash
kubectl get events -n crunchyroll --sort-by='.lastTimestamp'
```

### Resource Usage

```bash
kubectl top pods -n crunchyroll
kubectl top nodes
```

## Troubleshooting

### Pods not starting

```bash
kubectl describe pod <pod-name> -n crunchyroll
kubectl logs <pod-name> -n crunchyroll
```

### Image pull errors

Check if registry secret is created:
```bash
kubectl get secret gitlab-registry -n crunchyroll
```

### Ingress not working

Check ingress controller:
```bash
kubectl get pods -n ingress-nginx
kubectl logs -n ingress-nginx <ingress-controller-pod>
```

Check ingress configuration:
```bash
kubectl describe ingress crunchyroll-ingress -n crunchyroll
```

## Clean Up

Delete all resources:

```bash
kubectl delete namespace crunchyroll
```

Or delete individually:

```bash
kubectl delete -f k8s/
```

## Production Considerations

1. **Resource Limits**: Adjust CPU/memory limits based on your workload
2. **Replicas**: Set appropriate replica counts for high availability
3. **Persistent Storage**: Add PersistentVolumes if you need data persistence
4. **Secrets Management**: Use Kubernetes Secrets or external secret managers
5. **Network Policies**: Implement network policies for security
6. **Monitoring**: Set up Prometheus and Grafana for monitoring
7. **Logging**: Configure centralized logging (ELK/EFK stack)
8. **Backup**: Implement backup strategies for critical data

## GitLab CI/CD Integration

Add this stage to `.gitlab-ci.yml`:

```yaml
deploy:kubernetes:
  stage: deploy
  image: bitnami/kubectl:latest
  script:
    - kubectl config set-cluster k8s --server="$KUBE_URL" --insecure-skip-tls-verify=true
    - kubectl config set-credentials admin --token="$KUBE_TOKEN"
    - kubectl config set-context default --cluster=k8s --user=admin
    - kubectl config use-context default
    - kubectl apply -f k8s/
    - kubectl rollout status deployment/backend -n crunchyroll
    - kubectl rollout status deployment/frontend -n crunchyroll
  only:
    - main
  when: manual
  environment:
    name: production
    url: https://crunchyroll.yourdomain.com
```

Add these CI/CD variables in GitLab:
- `KUBE_URL`: Your Kubernetes API server URL
- `KUBE_TOKEN`: Service account token with deployment permissions
