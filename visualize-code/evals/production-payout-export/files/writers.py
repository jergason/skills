import csv
import sqlite3
from contextlib import closing


def write_csv(transfer_ids, path):
    with open(path, "w", newline="") as output:
        writer = csv.writer(output)
        writer.writerow(["transfer_id"])
        writer.writerows((transfer_id,) for transfer_id in transfer_ids)


def write_ledger(transfer_ids, path):
    with closing(sqlite3.connect(path)) as db, db:
        db.execute("CREATE TABLE IF NOT EXISTS payouts (transfer_id TEXT PRIMARY KEY)")
        db.executemany(
            "INSERT OR IGNORE INTO payouts (transfer_id) VALUES (?)",
            ((transfer_id,) for transfer_id in transfer_ids),
        )
