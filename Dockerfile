# Plain static site served on port 8080 (Fly.io)
FROM pierrezemb/gostatic
COPY index.html offer.html privacy.html /srv/http/
COPY assets /srv/http/assets
COPY Photo/photos /srv/http/Photo/photos
COPY Photo/Feedbacks /srv/http/Photo/Feedbacks
COPY Photo/Mascot.jpg /srv/http/Photo/Mascot.jpg
# HTTPS redirect is handled by Fly (force_https in fly.toml)
CMD ["-port", "8080", "-enable-logging"]
