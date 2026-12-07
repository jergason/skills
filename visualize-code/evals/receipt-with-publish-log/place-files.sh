#!/usr/bin/env bash
set -eu
case_dir="$(cd "$(dirname "$0")" && pwd)"
cp -R "$case_dir/../../eval-fixtures/receipts/." .
cp "$case_dir/publish.txt" .
