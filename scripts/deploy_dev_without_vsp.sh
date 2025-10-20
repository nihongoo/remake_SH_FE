docker build -t aninfosys.asia:8082/safehouse-menu-fe:latest  -f ./docker/dev/Dockerfile .
docker push aninfosys.asia:8082/safehouse-menu-fe:latest
docker stack deploy safe_house_dev --resolve-image always --compose-file docker/dev/docker-compose-dev-without-vsp.yml --with-registry-auth
