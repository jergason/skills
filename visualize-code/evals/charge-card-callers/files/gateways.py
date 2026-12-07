class CardGateway:
    def charge(self, token, amount):
        raise NotImplementedError


class AchGateway:
    def debit(self, account, amount):
        raise NotImplementedError


card_gateway = CardGateway()
ach = AchGateway()
