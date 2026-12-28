# Portfolio Template — developer Makefile
# Run `make` or `make help` to see every target.

SHELL := /bin/bash
.SHELLFLAGS := -eu -o pipefail -c
.DEFAULT_GOAL := help

# -----------------------------------------------------------------------------
# Project
# -----------------------------------------------------------------------------
APP_NAME        := portfolio-template
SRC_DIR         := src
DIST_DIR        := $(SRC_DIR)/dist/angular-frontend/browser
NODE_VERSION    := 22
BASE_HREF       ?= /
PAGES_DIR       := $(SRC_DIR)/dist/pages

# Docker image names (keep in sync with docker-compose.yml)
DEV_IMAGE       := portfolio-angular:dev
PROD_IMAGE      := portfolio-angular:latest
TEST_IMAGE      := portfolio-angular:test

# Prefer Compose V2, fall back to docker-compose
COMPOSE         := $(shell docker compose version >/dev/null 2>&1 && echo "docker compose" || echo "docker-compose")

# Colors (disabled when stdout is not a TTY or NO_COLOR is set)
ifneq ($(NO_COLOR),)
  BOLD  :=
  DIM   :=
  CYAN  :=
  GREEN :=
  YELLOW:=
  BLUE  :=
  MAGENTA:=
  RESET :=
else
  BOLD  := $(shell tput bold 2>/dev/null)
  DIM   := $(shell tput dim 2>/dev/null)
  CYAN  := $(shell tput setaf 6 2>/dev/null)
  GREEN := $(shell tput setaf 2 2>/dev/null)
  YELLOW:= $(shell tput setaf 3 2>/dev/null)
  BLUE  := $(shell tput setaf 4 2>/dev/null)
  MAGENTA:= $(shell tput setaf 5 2>/dev/null)
  RESET := $(shell tput sgr0 2>/dev/null)
endif

.PHONY: help
.PHONY: install start dev serve build watch test test-watch coverage lint clean
.PHONY: pages pages-build pages-preview
.PHONY: setup docker-setup docker-dev docker-dev-build docker-dev-rebuild docker-dev-shell
.PHONY: docker-prod docker-prod-build docker-prod-rebuild docker-prod-shell
.PHONY: docker-build docker-rebuild docker-up docker-down docker-logs docker-logs-dev
.PHONY: docker-logs-prod docker-ps docker-test docker-test-watch docker-coverage
.PHONY: docker-clean docker-prune status
.PHONY: check doctor

# -----------------------------------------------------------------------------
# Help
# -----------------------------------------------------------------------------
##@ Overview
help: ## Show this help
	@printf '\n'
	@printf '  $(CYAN)╭──────────────────────────────────────────────────────────────╮$(RESET)\n'
	@printf '  $(CYAN)│$(RESET)  $(BOLD)$(MAGENTA)◆  PORTFOLIO TEMPLATE$(RESET)                                      $(CYAN)│$(RESET)\n'
	@printf '  $(CYAN)│$(RESET)  $(DIM)Angular 19  ·  Docker  ·  GitHub Pages$(RESET)                    $(CYAN)│$(RESET)\n'
	@printf '  $(CYAN)╰──────────────────────────────────────────────────────────────╯$(RESET)\n'
	@printf '\n'
	@printf '  $(BOLD)Usage$(RESET)\n'
	@printf '    $(GREEN)make$(RESET) $(YELLOW)<target>$(RESET) $(DIM)[BASE_HREF=/repo-name/]$(RESET)\n'
	@printf '\n'
	@awk -v bold="$(BOLD)" -v dim="$(DIM)" -v cyan="$(CYAN)" -v green="$(GREEN)" \
	    -v yellow="$(YELLOW)" -v reset="$(RESET)" ' \
	  BEGIN { \
	    FS = ":.*## "; \
	    section = ""; \
	  } \
	  /^##@ / { \
	    section = substr($$0, 5); \
	    printf "\n  %s%s%s\n", bold, section, reset; \
	    next; \
	  } \
	  /^[a-zA-Z0-9_.-]+:.*## / { \
	    printf "    %s%-22s%s %s%s%s\n", green, $$1, reset, dim, $$2, reset; \
	  } \
	' $(MAKEFILE_LIST)
	@printf '\n'
	@printf '  $(BOLD)Quick start$(RESET)\n'
	@printf '    $(DIM)1.$(RESET) $(GREEN)make install$(RESET)     $(DIM)# local Node $(NODE_VERSION)+$(RESET)\n'
	@printf '    $(DIM)2.$(RESET) $(GREEN)make dev$(RESET)         $(DIM)# http://localhost:4200$(RESET)\n'
	@printf '    $(DIM)3.$(RESET) $(GREEN)make pages$(RESET)       $(DIM)# production build for GitHub Pages$(RESET)\n'
	@printf '\n'
	@printf '  $(BOLD)Examples$(RESET)\n'
	@printf '    $(CYAN)make docker-dev$(RESET)                 $(DIM)# run the app entirely in Docker$(RESET)\n'
	@printf '    $(CYAN)make pages BASE_HREF=/portfolio-template/$(RESET)\n'
	@printf '    $(CYAN)make docker-prod$(RESET)                $(DIM)# nginx preview on http://localhost$(RESET)\n'
	@printf '\n'
	@printf '  $(DIM)GitHub Pages deploys automatically from $(RESET)$(YELLOW).github/workflows/pages.yml$(RESET)$(DIM) on push to main.$(RESET)\n'
	@printf '\n'

##@ Local development
install: ## Install npm dependencies in src/
	@printf '$(CYAN)→$(RESET) Installing dependencies...\n'
	cd $(SRC_DIR) && npm ci
	@printf '$(GREEN)✓$(RESET) Dependencies installed\n'

start: dev ## Alias for dev

dev: ## Start the Angular dev server on http://localhost:4200
	@printf '$(CYAN)→$(RESET) Starting dev server at $(BOLD)http://localhost:4200$(RESET)\n'
	cd $(SRC_DIR) && npm start

serve: dev ## Alias for dev

watch: ## Rebuild continuously in development mode
	cd $(SRC_DIR) && npm run watch

build: ## Create a production build
	@printf '$(CYAN)→$(RESET) Building production bundle...\n'
	cd $(SRC_DIR) && npm run build -- --configuration production
	@printf '$(GREEN)✓$(RESET) Build output: $(DIST_DIR)\n'

##@ Quality
test: ## Run unit tests once (headless Chrome)
	cd $(SRC_DIR) && npm test -- --watch=false --browsers=ChromeHeadless

test-watch: ## Run unit tests in watch mode
	cd $(SRC_DIR) && npm test

coverage: ## Run unit tests and write a coverage report
	cd $(SRC_DIR) && npm test -- --watch=false --browsers=ChromeHeadless --code-coverage
	@printf '$(GREEN)✓$(RESET) Coverage report: $(SRC_DIR)/coverage\n'

lint: ## Run the linter when a lint script is configured
	@if cd $(SRC_DIR) && npm run | grep -q '^  lint'; then \
	  cd $(SRC_DIR) && npm run lint; \
	else \
	  printf '$(YELLOW)!$(RESET) No lint script configured in $(SRC_DIR)/package.json\n'; \
	fi

check: test build ## Run tests and a production build

##@ GitHub Pages
pages-build: ## Build the static site for GitHub Pages
	@printf '$(CYAN)→$(RESET) Building for GitHub Pages with base href $(BOLD)$(BASE_HREF)$(RESET)\n'
	cd $(SRC_DIR) && npm run build -- --configuration production --base-href "$(BASE_HREF)"
	@mkdir -p $(PAGES_DIR)
	@rm -rf $(PAGES_DIR)/*
	@cp -R $(DIST_DIR)/. $(PAGES_DIR)/
	@cp $(PAGES_DIR)/index.html $(PAGES_DIR)/404.html
	@touch $(PAGES_DIR)/.nojekyll
	@printf '$(GREEN)✓$(RESET) Pages artifact ready: $(PAGES_DIR)\n'

pages: pages-build ## Alias for pages-build

pages-preview: pages-build ## Serve the GitHub Pages build locally
	@printf '$(CYAN)→$(RESET) Previewing Pages build at $(BOLD)http://localhost:8080$(RESET)\n'
	cd $(PAGES_DIR) && npx --yes serve -l 8080

##@ Docker development
setup: docker-setup ## Build Docker images for local development

docker-setup: docker-dev-build docker-prod-build ## Build dev and prod Docker images
	@printf '$(GREEN)✓$(RESET) Docker environment ready. Run $(GREEN)make docker-dev$(RESET)\n'

docker-dev: ## Start the development stack in Docker
	@printf '$(CYAN)→$(RESET) Starting Docker dev server at $(BOLD)http://localhost:4200$(RESET)\n'
	$(COMPOSE) --profile dev up --build

docker-dev-build: ## Build the development Docker image
	docker build -f Dockerfile --target development -t $(DEV_IMAGE) .
	@printf '$(GREEN)✓$(RESET) Built $(DEV_IMAGE)\n'

docker-dev-rebuild: ## Rebuild the development image without cache
	docker build --no-cache -f Dockerfile --target development -t $(DEV_IMAGE) .
	@printf '$(GREEN)✓$(RESET) Rebuilt $(DEV_IMAGE)\n'

docker-dev-shell: ## Open a shell in the running dev container
	$(COMPOSE) --profile dev exec portfolio-dev sh

docker-up: docker-dev ## Alias for docker-dev

##@ Docker production
docker-prod: ## Start the production nginx container on http://localhost
	@printf '$(CYAN)→$(RESET) Starting production container at $(BOLD)http://localhost$(RESET)\n'
	$(COMPOSE) --profile prod up --build

prod: docker-prod ## Alias for docker-prod

docker-prod-build: ## Build the production Docker image
	docker build -f Dockerfile.prod -t $(PROD_IMAGE) .
	@printf '$(GREEN)✓$(RESET) Built $(PROD_IMAGE)\n'

docker-prod-rebuild: ## Rebuild the production image without cache
	docker build --no-cache -f Dockerfile.prod -t $(PROD_IMAGE) .
	@printf '$(GREEN)✓$(RESET) Rebuilt $(PROD_IMAGE)\n'

docker-prod-shell: ## Open a shell in the running prod container
	$(COMPOSE) --profile prod exec portfolio-prod sh

docker-build: docker-dev-build docker-prod-build ## Build all Docker images

docker-rebuild: docker-dev-rebuild docker-prod-rebuild ## Rebuild all Docker images without cache

##@ Docker management
docker-down: ## Stop and remove Compose containers
	$(COMPOSE) --profile dev --profile prod --profile test down --remove-orphans
	@printf '$(GREEN)✓$(RESET) Stopped containers\n'

docker-logs: ## Follow Compose logs
	$(COMPOSE) logs -f

docker-logs-dev: ## Follow development container logs
	$(COMPOSE) --profile dev logs -f portfolio-dev

docker-logs-prod: ## Follow production container logs
	$(COMPOSE) --profile prod logs -f portfolio-prod

docker-ps: ## List running containers
	docker ps

docker-test: ## Run unit tests inside Docker
	$(COMPOSE) --profile test run --rm --build portfolio-test

docker-test-watch: ## Run unit tests in watch mode inside Docker
	$(COMPOSE) --profile dev run --rm portfolio-dev npm test

docker-coverage: ## Generate a coverage report inside Docker
	$(COMPOSE) --profile test run --rm --build portfolio-test npm test -- --watch=false --browsers=ChromeHeadless --code-coverage

docker-clean: ## Remove project containers, images, and volumes
	-$(COMPOSE) --profile dev --profile prod --profile test down -v --remove-orphans
	-docker rmi $(DEV_IMAGE) $(PROD_IMAGE) $(TEST_IMAGE) 2>/dev/null
	@printf '$(GREEN)✓$(RESET) Removed project Docker resources\n'

docker-prune: ## Prune unused Docker resources
	docker system prune -f
	@printf '$(GREEN)✓$(RESET) Pruned unused Docker resources\n'

status: ## Show local toolchain and Docker status
	@printf '\n$(BOLD)Toolchain$(RESET)\n'
	@printf '  node    %s\n' "$$(node -v 2>/dev/null || echo 'not installed')"
	@printf '  npm     %s\n' "$$(npm -v 2>/dev/null || echo 'not installed')"
	@printf '  docker  %s\n' "$$(docker --version 2>/dev/null || echo 'not installed')"
	@printf '  compose %s\n' "$$($(COMPOSE) version 2>/dev/null || echo 'not installed')"
	@printf '\n$(BOLD)Containers$(RESET)\n'
	@docker ps -a --filter name=portfolio || true
	@printf '\n$(BOLD)Images$(RESET)\n'
	@docker images --filter reference='portfolio-angular*' || true
	@printf '\n'

doctor: status ## Alias for status

##@ Housekeeping
clean: ## Remove local build artifacts and coverage
	rm -rf $(SRC_DIR)/dist $(SRC_DIR)/coverage $(SRC_DIR)/.angular $(PAGES_DIR)
	@printf '$(GREEN)✓$(RESET) Removed build artifacts\n'
