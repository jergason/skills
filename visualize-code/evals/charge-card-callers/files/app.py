from checkout import complete_checkout
from renewals import renew_due
from retries import retry_failed

ROUTES = {
    "POST /checkout": complete_checkout,
}

SCHEDULE = {
    "renewals": ("0 2 * * *", renew_due),
    "retries": ("15 * * * *", retry_failed),
}
