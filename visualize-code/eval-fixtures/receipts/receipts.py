import logging


def post_receipt(jobs, request):
    jobs.publish("receipt.render", request.json)
    return 202


def consume(message):
    try:
        return render(message.body)
    except KeyError as error:
        logging.error("Receipt failed, message=%s", message.id)
        raise error


def render(item):
    if "child" in item:
        return render(item["child"])
    return item["amount"]
