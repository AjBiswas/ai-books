import logging

logging.basicConfig(level=logging.INFO, format="%(levelname)-7s %(message)s", stream=__import__("sys").stdout)
log = logging.getLogger("agent")

log.info("asking model, 1200 prompt tokens")
log.warning("reply was not valid JSON, retrying")
log.debug("this detail is hidden at INFO level")
log.error("gave up after 3 attempts")
