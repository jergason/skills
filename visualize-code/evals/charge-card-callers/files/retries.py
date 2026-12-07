import billing

RETRY_HANDLERS = {
    "card": billing.charge_card,
    "ach": billing.charge_ach,
}


def retry_failed(failed_payments):
    return [
        RETRY_HANDLERS[payment.kind](payment.invoice)
        for payment in failed_payments
        if payment.attempts < 3
    ]
