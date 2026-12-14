COMPOSE = docker compose

all: up

.env:
	@echo "Missing .env -> creating it from .env.example (edit the secrets!)"
	@cp .env.example .env

up: .env
	$(COMPOSE) up --build -d
	@echo "App running on https://localhost:8443"

down:
	$(COMPOSE) down

logs:
	$(COMPOSE) logs -f

ps:
	$(COMPOSE) ps

# Fills the database with demo products (development only)
seed:
	$(COMPOSE) exec backend node prisma/seed.js

images:
	docker images

networks:
	docker network ls

clean: down
	docker system prune -f

fclean:
	$(COMPOSE) down -v --rmi local

re: fclean all

.PHONY: all up down logs ps seed images networks clean fclean re
