#!/usr/bin/env bash
# Re-run Book 1 labs that need the local model; each output is saved next to its script as NAME.out.txt.
# Skips labs whose .out.txt already exists. Progress goes to code2/labs.log.
cd "$(dirname "$0")/.."
for f in code2/ch43/text_to_sql.py code2/ch42/episodic_memory.py code2/ch15/memory.py code2/ch28/tracing.py code2/ch31/resilient.py \
         code2/ch10/context_packing.py code2/ch19/skills_loader.py code2/ch27/guardrails.py code2/ch17/agent_budget.py code2/ch07/few_shot.py \
         code2/ch26/evals.py code2/ch20/writer_reviewer.py code2/ch42/reasoning.py code2/ch40/tdd_loop.py code2/ch29/cost_cache.py \
         code2/ch30/streaming.py code2/ch25/synthetic_data.py code2/ch35/baby_rlm.py code2/ch45/optimise_prompt.py; do
  out="${f%.py}.out.txt"
  [ -s "$out" ] && continue
  start=$(date +%s)
  PYTHONIOENCODING=utf-8 python -u "$f" > "$out.part" 2>&1 && mv "$out.part" "$out"
  echo "$f exit=$? $(( $(date +%s) - start ))s" >> code2/labs.log
done
echo ALL_DONE >> code2/labs.log
