# Matched frame measurements

Two interleaved runs per build, Windows / Node 25.1.0, 20 warmup + 100 measured frames per workload. Means of the two medians and the two p95s, milliseconds. Actual Pi TUI → headless xterm, not GPU paint latency. Raw JSONL includes CPU, process RSS, bytes, write count and input checks. Neither build dropped any injected keys; both issued 200 terminal writes / 100 requested frames in each workload. Windows CPU timing is coarse.

|Workload|Beta 1 p50 / p95|Beta 2 p50 / p95|
|---|---:|---:|
|English|15.48 / 16.28|15.43 / 16.21|
|Short Arabic|15.37 / 16.09|15.37 / 16.10|
|Long Arabic|15.30 / 16.20|15.39 / 16.07|
|Mixed stream|15.43 / 16.21|15.46 / 16.29|
|600-row history|30.59 / 40.72|15.29 / 16.09|
|Repeated resize|15.34 / 15.99|15.36 / 16.19|

The first iteration cycled the 512-row cache in the history workload. The final cache permits 1,024 entries with a cap of 1,048,576 UTF-16 units of source + output. The [layout-only microbench](layout.log) is noisier: one loop of streaming updates took 35.4 ms vs 45.3 ms total, whereas end-to-end mixed frame p95 was within 0.1 ms. Do not extrapolate to every machine, terminal or history size.
