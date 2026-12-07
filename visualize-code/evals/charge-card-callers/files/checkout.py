import billing


def complete_checkout(cart):
    invoice = cart.to_invoice()
    if cart.payment_method == "card":
        return billing.charge_card(invoice)
    return billing.charge_ach(invoice)
