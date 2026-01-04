
set -e

echo "Creating automation framework structure..."

mkdir -p \
.github/workflows \
configs/env \
src/{features/{smoke,regression},steps,commons,pages,locators,types,fixtures} \
reports/html \
screenshots \
videos \
logs \
scripts

touch \
playwright.config.ts \
cucumber.js \
tsconfig.json \
README.md

echo "Structure created successfully"
