import tomllib

import billing

with open("settings/renewals.toml", "rb") as f:
    SETTINGS = tomllib.load(f)


def renew_due(subscriptions):
    charge = getattr(billing, f"charge_{SETTINGS['method']}")
    return [charge(sub.next_invoice()) for sub in subscriptions if sub.is_due()]
