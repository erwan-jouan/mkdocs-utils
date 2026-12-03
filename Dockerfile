ARG ZENSICAL_VERSION=0.1.5
FROM squidfunk/mkdocs-material:${ZENSICAL_VERSION}

COPY py/requirements.txt /tmp/requirements.txt
RUN pip install --no-cache-dir -r /tmp/requirements.txt