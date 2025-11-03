#!/bin/bash

set -euo pipefail
VERSION=$(git rev-parse HEAD)

# Build the image into minikube
eval $(minikube docker-env)
docker build -t link-shortener:$VERSION .

# Deploy the chart
helm upgrade --install link-shortener deployments/app --set image.tag=$VERSION