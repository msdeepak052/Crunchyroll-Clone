# Helm Chart for Crunchyroll

Complete Helm chart for deploying Crunchyroll anime streaming platform on Kubernetes.

## Prerequisites

- Kubernetes 1.19+
- Helm 3.0+
- NGINX Ingress Controller
- kubectl configured

## Chart Structure

```
helm/crunchyroll/
├── Chart.yaml              # Chart metadata
├── values.yaml             # Default values
├── values-dev.yaml         # Development environment
├── values-prod.yaml        # Production environment
└── templates/
    ├── namespace.yaml
    ├── backend-deployment.yaml
    ├── backend-service.yaml
    ├── frontend-deployment.yaml
    ├── frontend-service.yaml
    ├── ingress.yaml
    ├── configmap.yaml
    ├── hpa.yaml
    ├── serviceaccount.yaml
    └── NOTES.txt
```

## Quick Start

### 1. Update Values

Edit `helm/crunchyroll/values.yaml` and update:
- Image repositories (replace `your-username`)
- Ingress host
- Resource limits

### 2. Create Registry Secret

```bash
kubectl create namespace crunchyroll

kubectl create secret docker-registry gitlab-registry \
  --docker-server=registry.gitlab.com \
  --docker-username=YOUR_GITLAB_USERNAME \
  --docker-password=YOUR_GITLAB_TOKEN \
  --docker-email=YOUR_EMAIL \
  --namespace=crunchyroll
```

### 3. Install Chart

```bash
# Install with default values
helm install crunchyroll ./helm/crunchyroll

# Install with custom values
helm install crunchyroll ./helm/crunchyroll -f ./helm/crunchyroll/values-prod.yaml

# Install in specific namespace
helm install crunchyroll ./helm/crunchyroll --namespace crunchyroll --create-namespace
```

## Configuration

### Default Values (values.yaml)

Key configurations:
- `backend.replicaCount`: 2
- `frontend.replicaCount`: 2
- `ingress.enabled`: true
- `autoscaling.enabled`: true

### Development (values-dev.yaml)

```bash
helm install crunchyroll ./helm/crunchyroll -f ./helm/crunchyroll/values-dev.yaml
```

### Production (values-prod.yaml)

```bash
helm install crunchyroll ./helm/crunchyroll -f ./helm/crunchyroll/values-prod.yaml
```

## Helm Commands

### Install
```bash
helm install crunchyroll ./helm/crunchyroll
```

### Upgrade
```bash
helm upgrade crunchyroll ./helm/crunchyroll
```

### Rollback
```bash
helm rollback crunchyroll
```

### Uninstall
```bash
helm uninstall crunchyroll
```

### List Releases
```bash
helm list
```

### Get Values
```bash
helm get values crunchyroll
```

### Dry Run
```bash
helm install crunchyroll ./helm/crunchyroll --dry-run --debug
```

### Template
```bash
helm template crunchyroll ./helm/crunchyroll
```

## Customization

### Override Values

Create custom values file:
```yaml
# my-values.yaml
backend:
  replicaCount: 5
  image:
    tag: v2.0.0

ingress:
  host: my-custom-domain.com
```

Install with custom values:
```bash
helm install crunchyroll ./helm/crunchyroll -f my-values.yaml
```

### Set Individual Values

```bash
helm install crunchyroll ./helm/crunchyroll \
  --set backend.replicaCount=3 \
  --set ingress.host=crunchyroll.example.com
```

## Verify Deployment

```bash
# Check release status
helm status crunchyroll

# Check all resources
kubectl get all -n crunchyroll

# Check ingress
kubectl get ingress -n crunchyroll

# Check HPA
kubectl get hpa -n crunchyroll
```

## Access Application

```bash
# Get ingress URL
kubectl get ingress -n crunchyroll

# Port forward (testing)
kubectl port-forward svc/frontend 8080:80 -n crunchyroll
```

## Upgrade Strategy

```bash
# Update image tag
helm upgrade crunchyroll ./helm/crunchyroll \
  --set backend.image.tag=v2.0.0 \
  --set frontend.image.tag=v2.0.0

# Upgrade with new values file
helm upgrade crunchyroll ./helm/crunchyroll -f values-prod.yaml
```

## Troubleshooting

### Check Helm Release
```bash
helm list
helm status crunchyroll
helm get manifest crunchyroll
```

### Debug Template
```bash
helm template crunchyroll ./helm/crunchyroll --debug
```

### View History
```bash
helm history crunchyroll
```

## GitLab CI/CD Integration

Add to `.gitlab-ci.yml`:

```yaml
deploy:helm:
  stage: deploy
  image: alpine/helm:latest
  before_script:
    - helm version
    - kubectl version --client
  script:
    - helm upgrade --install crunchyroll ./helm/crunchyroll 
        --namespace crunchyroll 
        --create-namespace
        --set backend.image.repository=$CI_REGISTRY_IMAGE/backend
        --set backend.image.tag=$CI_COMMIT_SHORT_SHA
        --set frontend.image.repository=$CI_REGISTRY_IMAGE/frontend
        --set frontend.image.tag=$CI_COMMIT_SHORT_SHA
        --wait
  only:
    - main
```
