docker build -t aninfosys.asia:8082/safehouse-menu-fe:latest  -f ./docker/Dockerfile_dev .
docker push aninfosys.asia:8082/safehouse-menu-fe:latest
docker stack deploy safehouse --resolve-image always --compose-file docker/docker-compose.yml --with-registry-auth
