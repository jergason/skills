from gateways import ach, card_gateway


def charge_card(invoice):
    return card_gateway.charge(invoice.customer.card_token, invoice.total)


def charge_ach(invoice):
    return ach.debit(invoice.customer.bank_account, invoice.total)
