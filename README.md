# link.nisa.la

A simple shortlink service for hosting redirects, pastes, and files.

Built with a bunch of technologies I haven't used before (and a few I have):

- React Router
- Mantine
- MikroORM
- Docker + Helm + K8s + Cloudflare Tunnels for deployment
- Admin panel protected by Cloudflare Access (Zero Trust)

## Setup

To set up Cloudflare ingress, [follow the guide here.](https://github.com/STRRL/cloudflare-tunnel-ingress-controller)

Then, run `./deploy.bash` to build and deploy to k8s. Tuning might be necessary since the scripts are specific to my setup.
