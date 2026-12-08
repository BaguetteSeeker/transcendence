all:
	docker compose -f docker-compose.yml up --build -d

clean:
	docker compose -f docker-compose.yml down -v

fclean: clean
	docker system prune -af

re: fclean all

images:
	docker images

networks:
	docker network ls

ps:
	docker ps

.PHONY: all clean fclean re image networks ps