def eligible_ids(transfers):
    return [
        transfer["id"]
        for transfer in transfers
        if transfer["state"] == "settled" and not transfer["on_hold"]
    ]
