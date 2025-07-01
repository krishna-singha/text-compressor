# Huffman Text Compressor Makefile

.DEFAULT_GOAL := help

.PHONY: help
help: ## Show available commands
	@echo "Available commands:"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | \
		awk 'BEGIN {FS = ":.*?## "}; {printf "  %-15s %s\n", $$1, $$2}'

.PHONY: install
install: ## Install dependencies
	npm install

.PHONY: dev
dev: ## Start development server
	npm run dev

.PHONY: build
build: ## Build for production
	npm run build

.PHONY: start
start: ## Start production server
	npm run start

.PHONY: lint
lint: ## Run linter
	npm run lint

.PHONY: lint-fix
lint-fix: ## Fix linting issues
	npm run lint:fix

.PHONY: type-check
type-check: ## Check TypeScript types
	npx tsc --noEmit

.PHONY: check
check: lint type-check ## Run all checks

.PHONY: clean
clean: ## Clean build artifacts
	rm -rf .next out

.PHONY: clean-all
clean-all: clean ## Clean everything including node_modules
	rm -rf node_modules package-lock.json
	$(MAKE) install
