# Makefile
# Project: Ark-stuTrak
# Maintaner: David H Tekwie <yamis.spiriteagle@gmail.com>
# Date: January 2026
# Caution: Speak to maintainer before executing these commands.
# Application: ark-stuTrak
dev-rebuild:
	docker-compose down
	docker-compose build --no-cache
	docker-compose up
dev-up:
	docker-compose up --build
prod-up:
	docker-compose up -d --build --no-cache
build:
	docker-compose build --no-cache --force-rm
down:
	docker-compose down