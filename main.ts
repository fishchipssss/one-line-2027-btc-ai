// One Line for 2027: Bitcoin and AI
// make.fun bounty entry — one honest, checkable prediction.
// Draft candidates considered (judged on: on-subject, plain confidence,
// checkable by end-2027, real BTC/agent interaction, memorability):
//  1. Agents pay in stablecoins, BTC stays treasury humans hoard. — clear,
//     contrarian on "machine cash", direction checkable. FRONT-RUNNER.
//  2. A major platform lets agents spend BTC; prompt-injection theft follows.
//     — vivid event, but two claims bolted together.
//  3. Lightning agent micropayments stay <1% of BTC txns. — precise but dry.
//  4. Agents rent GPUs in dollars; humans post BTC as collateral for AI.
//     — good insight, "much" is uncheckable as worded.
//  5. A top bank/broker offers capped agent BTC wallets with human approval.
//     — realistic custody call, narrower than (1).
//  6. Miners selling power to AI data centers matters more than agent BTC
//     payments. — sharp, but already the field's consensus talking point.
//  7. More BTC moves on AI rebalancing advice than AI direct spending.
//     — elegant, hard for end-2027 to prove either way.
//  8. Agent BTC stays custodied with kill switches after first big exploit.
//     — plausible, overlaps (5), exploit timing is a coin flip.
//  9. Agent bots spike BTC fees once, then collapse. — fun, low base rate.
// 10. 5%+ of spot BTC volume AI-initiated, mostly rebalancing.
//     — threshold is specific but invented; confidence would be ~50%.
// Pick: (1), tightened on revision: "mostly" becomes a checkable >90%
// threshold on agents' crypto payments, and "end-2027" becomes Dec 2027,
// so the end of 2027 can plainly prove the line right or wrong. It stakes
// a direction on how agents actually transact versus how humans hold BTC,
// with confidence stated, in one memorable contrast: hoard vs machine cash.
// Prints the line to stdout and writes it (no trailing newline) to
// entry.txt in the output directory (MAKEFUN_OUTPUT_DIR, default /output),
// the judged artifact for this program/v1 contest (gate: 1-200 chars).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "By Dec 2027, over 90% of AI agents' crypto payments will be in stablecoins, not Bitcoin — BTC stays the treasury humans hoard, too volatile to be machine cash. (65% confident)";

console.log(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
