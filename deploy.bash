#!/bin/bash

set -euo pipefail
VERSION=$(git rev-parse HEAD)

DOCKER_CONTEXT=m1 docker build -t link-shortener:$VERSION .

# Deploy the chart
helm upgrade --install link-shortener deployments/app --set image.tag=$VERSION