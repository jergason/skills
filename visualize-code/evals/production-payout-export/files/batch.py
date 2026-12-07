import tomllib

from eligibility import eligible_ids
from writers import write_csv, write_ledger


WRITERS = {"csv": write_csv, "ledger": write_ledger}


def run_batch(transfers, config_path):
    with open(config_path, "rb") as config:
        export = tomllib.load(config)["export"]
    transfer_ids = eligible_ids(transfers)
    write = WRITERS[export["writer"]]
    write(transfer_ids, export["path"])
