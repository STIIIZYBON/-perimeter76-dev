# 9.10.1758

Accelerated simulation yields after a target 12 ms CPU budget (at least one fixed step, at most 60), with a 4 ms timer yield. Watch mode retains its three-step maximum. Terminal reports batch timing, steps and batches exceeding 50 ms. Individual expensive AI or engine operations may still exceed the budget; the wave 35 freeze is not yet reproduced or resolved by evidence. No change to simulation time step, saves or live release.
