ARG ZENSICAL_VERSION=0.1.5
FROM zensical/zensical:${ZENSICAL_VERSION}

COPY py/requirements.txt /tmp/requirements.txt
RUN pip install --no-cache-dir -r /tmp/requirements.txt