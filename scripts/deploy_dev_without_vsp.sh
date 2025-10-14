docker build -t old.aninfosys.asia:8082/safehouse-menu-fe:latest  -f ./docker/Dockerfile_dev .
docker push old.aninfosys.asia:8082/safehouse-menu-fe:latest
docker stack deploy safe_house_dev --resolve-image always --compose-file docker/docker-compose-dev-without-vsp.yml --with-registry-auth
