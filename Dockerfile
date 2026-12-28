# Ruby for Jekyll, same version as .github/workflows/pages.yml
FROM ruby:4.0

WORKDIR /usr/src/app

# Copy Gemfile (+ lockfile when present) into the container
COPY Gemfile* ./
RUN bundle install --jobs=4 --retry=3

# Command to serve the Jekyll site
CMD ["bundle", "exec", "jekyll", "serve", "-H", "0.0.0.0", "-w", "--config", "_config.yml,_config_docker.yml"]
