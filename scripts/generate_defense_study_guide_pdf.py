#!/usr/bin/env python3
"""
Generates a 23-page plain-English Study & Presentation Guide (.docx and .pdf)
with each slide image from Honours_Defense_Presentation_Simplified_22Slides.pptx
paired on its own page with an easy-to-understand breakdown and spoken script.
"""

import subprocess
from pathlib import Path

import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn

PROJECT_ROOT = Path(__file__).resolve().parents[1]
DISS_DIR = PROJECT_ROOT / "dissertation"
PREVIEW_DIR = PROJECT_ROOT / "docs" / "figures" / "unizulu_slides_simplified_preview"

OUT_DOCX = DISS_DIR / "Honours_Defense_Study_Guide_All_23_Slides.docx"
OUT_PDF = DISS_DIR / "Honours_Defense_Study_Guide_All_23_Slides.pdf"

NAVY = RGBColor(0x00, 0x2B, 0x5B)
GOLD = RGBColor(0x9A, 0x76, 0x11)
DARK = RGBColor(0x1E, 0x29, 0x3B)
MUTED = RGBColor(0x47, 0x55, 0x69)

SLIDES_GUIDE = [
    {
        "num": 1,
        "title": "Slide 1: Title Slide — Where Should Network Brains Live?",
        "about": "Introduces your name, student number, supervisors, university, and the big question of your research in plain English.",
        "points": [
            ("Title Meaning", "In Software Defined Networking (SDN), controllers are the 'brains' of the network. Your study tests AI (Deep Learning) against classic math rules to see where those brains should be placed."),
            ("Roadmap Box (Top-Right)", "Shows the examiners you are covering the entire dissertation cleanly: Front Matter (Slides 1–2), Problem & Literature (3–8), Setup (9–13), Results (14–21), and Conclusions (22–23)."),
        ],
        "say": "Good morning Prof. Mudali, Mr. Zwane, and members of the panel. My name is Thabang Buthelezi. My research asks a practical question: when we build a large SDN network, should we use AI or classic math rules to decide where to place the controllers? We tested both across 300 experiments, real Linux emulation, and 1,000 link failures.",
    },
    {
        "num": 2,
        "title": "Slide 2: Presentation Roadmap & Research in 30 Seconds",
        "about": "Gives the panel a 30-second spoiler of your whole dissertation before diving into the chapters.",
        "points": [
            ("Chapters 1–5 & Appendices", "Confirms every part of your signed dissertation is covered—from the introduction all the way to your SATNAC paper and raw appendix tables."),
            ("The 30-Second Takeaway", "On normal, stable networks (up to 50 switches), classic rules (GA, K-Means, K-Center) beat or tie AI with ZERO training wait. AI only pays off when links keep breaking and changing 59–208+ times."),
        ],
        "say": "Here is the whole story in 30 seconds before we dive in. My talk follows all five chapters of my dissertation. The big headline is simple: on stable networks up to 50 switches, classic algorithms beat or match Deep Reinforcement Learning without wasting 11 to 21 seconds on training. AI only earns back its training time when the network changes repeatedly—more than 59 to 208 times.",
    },
    {
        "num": 3,
        "title": "Slide 3: Chapter 1 — What Is SDN & Why Placement Matters?",
        "about": "Explains Software Defined Networking and the Controller Placement Problem using an everyday ambulance/fire-station analogy.",
        "points": [
            ("Old Networks vs. SDN", "In old networks, every router thinks for itself. SDN separates the 'Brains' (Controllers) from the 'Roads' (Switches) so one central software brain can control traffic."),
            ("Fire Station Analogy", "Putting k controllers across N cities is like placing fire stations: put them too far away and response is slow; put them behind one bridge and a single cut isolates a town."),
            ("Three Metrics We Measure", "1) Speed L(P) in ms (lower is faster); 2) Backup Safety Reach_avg (% reachable if 1 cable breaks); 3) Compute Time (separating AI training time ω_train from run time τ_inf)."),
        ],
        "say": "Chapter 1 sets the stage. SDN separates the network 'brains'—controllers—from the 'roads'—switches. Placing k controllers across N switches is just like placing fire stations across cities. That placement controls three things we measure: Speed in milliseconds, Backup Safety if one fiber cable breaks, and Compute Time.",
    },
    {
        "num": 4,
        "title": "Slide 4: Chapter 1 — The Problem: 4 Blind Spots in Prior Research",
        "about": "Explains the four specific gaps in existing papers that motivated your Honours study.",
        "points": [
            ("Blind Spot 1 — Hiding AI Training Time", "Papers brag AI decides in < 1 ms, while hiding the 11–21 seconds spent training it beforehand. That's unfair when classic rules solve from scratch in milliseconds."),
            ("Blind Spot 2 — Lucky Single Runs", "Many AI studies test only 1 map and 1 random seed—no statistical proof."),
            ("Blind Spot 3 — Ignoring Broken Links", "Optimizing speed alone can leave switches stranded behind a single fragile bridge cable."),
            ("Blind Spot 4 — No Real Guide", "Network engineers had no clear rule for when to use simple math vs. when to use AI."),
        ],
        "say": "In Section 1.3, we spotted four blind spots in earlier research. First, AI papers brag about under-1-millisecond decisions while hiding 11 to 21 seconds of training time. Second, they often test a single lucky run. Third, many ignore single-link cable cuts. And fourth, engineers had no clear guide on when AI is actually worth the trouble.",
    },
    {
        "num": 5,
        "title": "Slide 5: Chapter 1 — Our Goal, 7 Objectives & Significance",
        "about": "Groups your 7 dissertation objectives into 3 easy-to-remember stages: Build, Test, and Verify.",
        "points": [
            ("Main Goal", "Run a fair, reproducible benchmark of 5 methods on networks up to 50 switches, measuring Speed, Link-Cut Safety, and Compute Time together."),
            ("Stage A — Build (Obj. 1–2)", "Build one clean Python testbed with 6 networks and all 5 algorithms playing by the exact same rules."),
            ("Stage B — Test (Obj. 3–5)", "Prove AI actually learns (10 runs × 1,000 episodes), run 300 factorial tests (ANOVA), and plot 2D/3D trade-offs."),
            ("Stage C — Verify & Guide (Obj. 6–7)", "Verify rankings in real Mininet/OpenFlow, test 1,000 link failures, and create a simple decision guide (22/22 unit tests pass)."),
        ],
        "say": "Section 1.4 breaks our seven objectives into three simple stages. First, we built a fair Python testbed with all five algorithms. Second, we verified AI learning across 10 runs and ran 300 statistical experiments. Third, we validated everything inside real Mininet emulation, tested 1,000 link failures, and wrote a practical decision guide.",
    },
    {
        "num": 6,
        "title": "Slide 6: Chapter 2 — How SDN Works & Why Placement Is Hard",
        "about": "Explains the 3 layers of SDN and why we can't just brute-force check every possible controller location.",
        "points": [
            ("3 SDN Layers", "1) Data Plane (Open vSwitch moving packets); 2) Control Plane (Ryu/ONOS brains using OpenFlow); 3) Application Plane (security/traffic apps)."),
            ("Why Placement Is NP-Hard", "With 20 switches and 3 controllers, there are 1,140 combinations. With 50 switches and 5 controllers, there are 2,118,760 combinations!"),
            ("Why Smart Algorithms Matter", "Because checking millions of combinations is too slow, we need smart algorithms that balance average speed and worst-case speed."),
        ],
        "say": "Chapter 2 covers how SDN works in three layers—Data, Control, and Application. Why can't we just test every possible controller spot? Because it's NP-hard: at 20 switches and 3 controllers there are 1,140 options, and at 50 switches and 5 controllers there are over 2.1 million combinations. That's why we need smart algorithms.",
    },
    {
        "num": 7,
        "title": "Slide 7: Chapter 2 — The 3 Algorithm Families & Link-Cut Safety",
        "about": "Introduces the 3 families of placement algorithms and explains what a 'bridge link' failure means.",
        "points": [
            ("1. Classic Heuristics", "Fast math rules: Greedy K-Center spreads controllers far apart; Spatial K-Means groups nearby switches into clusters."),
            ("2. Evolutionary Search", "Genetic Algorithm (GA): tests a group of solutions and breeds better ones over 40 generations."),
            ("3. AI / Deep Learning", "Deep Q-Network (DQN): a neural network learns by trial-and-error using reward scores."),
            ("N − 1 Bridge Link Check", "A 'bridge link' is a single cable into a town. If that one cable gets cut, those switches are completely cut off from their controller."),
        ],
        "say": "Sections 2.3 to 2.6 group placement methods into three families: fast classic heuristics like Greedy K-Center and K-Means, evolutionary Genetic Algorithms, and Deep Reinforcement Learning like DQN. We also check single-link survivability—breaking one cable at a time to catch vulnerable 'bridge links' that could isolate switches.",
    },
    {
        "num": 8,
        "title": "Slide 8: Chapter 2 — What Was Missing (2021–2026 Literature Gap)",
        "about": "Shows a clean comparison table proving no 2021–2026 paper tested all 4 requirements together until yours.",
        "points": [
            ("How to Read the Table", "Each column is a crucial test: Speed, 1-Link Cut Safety, Splitting Train vs. Run Time, and Real Mininet Emulation."),
            ("Prior Studies (2021–2026)", "Earlier papers like Mohanty (2021), Benoudifa (2023), Kurra (2025), and Farahi (2026) each had 'No' or 'Partial' in key columns—none separated training from inference time."),
            ("This Study (Bottom Row)", "Your study is 'Yes' across all four columns at once—all 5 methods, exact 1-link cuts, split train/run times, and 5-way Mininet emulation."),
        ],
        "say": "Table 2.1 summarizes recent 2021-to-2026 papers. You can see the gap immediately: earlier studies checked speed or link cuts, and recent AI papers like Farahi (2026) focused on neural nets—but not a single one separated training time from inference time while also running exact N-1 failure checks and 5-way Mininet emulation. Our study fills all four columns.",
    },
    {
        "num": 9,
        "title": "Slide 9: Chapter 3 — Our Study Design & Two Clear Hypotheses",
        "about": "Shows Figure 3.1 (your research workflow) and states the two scientific hypotheses you tested.",
        "points": [
            ("No Cheating ('No Cross-Seeding')", "Classic methods (blue track) and AI (green track) run on the exact same maps independently. We never feed classic answers to help the AI."),
            ("CPU Thermal Cooldown", "Built-in pauses keep your computer from overheating so timing measurements stay 100% fair."),
            ("Two Hypotheses (α = 0.05)", "Null (H_01): AI does not beat classic methods. Alternative (H_11): AI gets good latency, but its training time makes it less efficient on stable maps."),
        ],
        "say": "Chapter 3 shows our research workflow in Figure 3.1. Both classic algorithms and AI run on the exact same networks with no cross-seeding—meaning no cheat sheets—and CPU cooldown pauses keep timings fair. We tested two hypotheses: H01, that AI doesn't beat classic methods, and H11, that AI's training time makes it less efficient on static maps.",
    },
    {
        "num": 10,
        "title": "Slide 10: Chapter 3 — The 6 Networks We Tested (Table 3.1)",
        "about": "Explains the 2 real-world networks and 4 synthetic networks used in your experiments.",
        "points": [
            ("2 Real Backbones", "Internet2 (20 nodes, 26 links — sparser US research backbone) and ATT-MPLS (21 nodes, 54 links — dense commercial carrier with lots of backup paths)."),
            ("BA-20 & BA-50 (Hub-and-Spoke)", "Barabási-Albert graphs look like airline route maps: a few giant central hubs connect everyone."),
            ("WX-20 & WX-50 (Flat Geographic)", "Waxman graphs look like city road grids: switches connect mostly to nearby neighbors."),
            ("Why Test Both?", "Algorithms behave very differently on hub-and-spoke maps vs. flat geographic grids!"),
        ],
        "say": "Table 3.1 lists our six test networks. We used two real wide-area backbones—sparser Internet2 and densely meshed ATT-MPLS—plus two synthetic families at 20 and 50 nodes: airline-style Barabási-Albert hub networks and city-grid-style Waxman geographic meshes. Testing both shapes is essential because a heuristic that loves hubs behaves differently on a flat grid.",
    },
    {
        "num": 11,
        "title": "Slide 11: Chapter 3 — Meet the 5 Algorithms & System Design",
        "about": "Introduces the 5 competing algorithms and Figure 3.2 (how your software modules connect together).",
        "points": [
            ("1. Random", "Blindly picks k controller locations—gives us the baseline floor to beat."),
            ("2. Greedy K-Center", "Picks k spots as far apart as possible so no edge switch is left far away."),
            ("3. Spatial K-Means", "Splits the map into k balanced geographic zones and picks each zone's center."),
            ("4. Genetic Algorithm (GA)", "Evolves candidate placements over 40 generations (like natural selection)."),
            ("5. PyTorch DQN (AI)", "Replicates Farahi et al. (2026) neural network (N → 64 → 64 → N) with 10,000-step replay memory, rewarded for both Speed and Reliability."),
        ],
        "say": "Figure 3.2 shows our system architecture and the five algorithms inside one unified Python codebase: Random as the baseline floor, Greedy K-Center to spread hubs apart, Spatial K-Means to cluster zones, a Genetic Algorithm evolving over 40 generations, and our PyTorch Deep Q-Network replicating the 2026 Farahi architecture.",
    },
    {
        "num": 12,
        "title": "Slide 12: Chapter 3 — How Our AI (DQN) Is Configured (Table 3.2)",
        "about": "Translates Table 3.2's technical AI hyperparameters into plain English to prove your AI setup was fair.",
        "points": [
            ("Why This Slide Matters", "Examiners often ask 'How did you configure the AI?' This proves you matched Farahi et al. (2026) with zero cherry-picked tuning."),
            ("Brain Size & Speed", "N → 64 → 64 → N (ReLU) neural layers, learning rate 0.001 (Adam optimizer)."),
            ("Memory & Exploration", "10,000-move replay buffer (batch 32); starts 100% random exploration and decays to 5% (ε = 1.0 → 0.05)."),
            ("Stability & Budget", "Target network syncs every 100 steps (γ = 0.99) across 1,000 training episodes."),
        ],
        "say": "Slide 12 summarizes Table 3.2 in plain terms to show how our AI was configured. Rather than inventing custom tricks, we matched the exact 2026 Farahi baseline: two 64-neuron hidden layers, a 0.001 Adam learning rate, a 10,000-step replay buffer, and epsilon-greedy exploration decaying from 100% down to 5% over 1,000 episodes.",
    },
    {
        "num": 13,
        "title": "Slide 13: Chapter 3 — Fairness Controls, Caching & Ethics (Sec. 3.4–3.6)",
        "about": "Explains the 3 exact metrics, the 300-run factorial matrix, your SHA-256 speed cache, and ethics.",
        "points": [
            ("3 Exact Metrics", "1) Speed L(P) in ms; 2) Backup Safety Reach_avg (% reachable after 1 link breaks); 3) Training time (ω_train) kept strictly separate from run time (τ_inf)."),
            ("300-Run Factorial Matrix", "5 algorithms × 2 shapes × 2 sizes × 3 budgets (k = 2, 3, 5) × 5 random seeds = 300 controlled runs (Table 3.3)."),
            ("SHA-256 Graph Cache", "Saves and reuses link-failure checks, speeding up AI training by 46.4% while matching exact Dijkstra math within 10⁻⁹."),
            ("Quality & Ethics", "22/22 unit tests pass; uses public/synthetic topologies with zero human-subject risks."),
        ],
        "say": "Sections 3.4 to 3.6 cover our fairness controls. Every run was scored on speed, single-link safety, and split train-versus-run compute time across a 300-run factorial matrix. We also built a SHA-256 graph cache that sped up failure checks by 46.4% with exact mathematical precision, verified by 22 passing unit tests.",
    },
    {
        "num": 14,
        "title": "Slide 14: Chapter 4 — Did Our AI Actually Learn? (1,000-Episode Proof)",
        "about": "Proves the AI genuinely learned on Internet2—and reveals 'The Catch' between study time and answer time.",
        "points": [
            ("Fast Learning", "On Internet2 (N = 20, k = 3), the AI converged in ~20 episodes, reaching a 13.199 average score (out of 15.0) and a 14.607 peak."),
            ("Good Final Placement", "Achieved 1.420 ms latency and 100% backup reliability—so the AI definitely worked!"),
            ("The Catch (Study Time vs. Answer Time)", "Training (studying) took 21.26 s uncached (11.40 s cached). Asking for a single decision afterward takes just 0.029 ms. On static maps, waiting 11–21 s to train isn't worth it when classic rules finish in milliseconds."),
        ],
        "say": "Moving to Chapter 4 results: first, did our AI actually learn? Figure 4.1 proves yes—it converged in about 20 episodes on Internet2, reaching 1.42 ms latency and 100% reliability. Here is the catch: training took 21.26 seconds uncached—or 11.40 seconds cached—just so a single decision afterward could run in 0.029 milliseconds.",
    },
    {
        "num": 15,
        "title": "Slide 15: Chapter 4 — 10-Run AI Stability Check (No Cherry-Picking)",
        "about": "Proves you didn't cherry-pick one lucky AI run—you tested 5 seeds on both real networks (10,000 episodes total).",
        "points": [
            ("10 Independent Runs", "Tested 5 different random seeds (42, 123, 256, 512, 1024) on both Internet2 and ATT-MPLS = 10,000 episodes total."),
            ("0 Out of 10 Crashes", "divergence_flag = False in all 10 runs—zero gradient explosions or training failures."),
            ("Consistent Peak Scores", "Internet2 peaked at 14.19 ± 0.06 (11.40 ms/episode); ATT-MPLS peaked at 14.85 ± 0.40 (19.22 ms/episode)."),
            ("Why It Matters", "Proves our AI was healthy and reproducible—so when classic methods beat it later, it's a real result, not a broken AI."),
        ],
        "say": "To avoid cherry-picking one lucky seed, Table 4.1 and Figure 4.2 audit our DQN across 5 random seeds on both Internet2 and ATT-MPLS—10,000 episodes total. Every single run converged smoothly with zero crashes and nearly identical peak scores, proving our AI benchmark is rock-solid.",
    },
    {
        "num": 16,
        "title": "Slide 16: Chapter 4 — Static Results: Hub-and-Spoke Maps (BA)",
        "about": "Shows who wins on airline-style hub networks (Figure 4.3): GA wins delay, Greedy K-Center wins instant speed.",
        "points": [
            ("How to Read Figure 4.3", "Bottom-Left is Best! Further left = faster compute; further down = lower latency. AI sits far to the right because of training time."),
            ("Genetic Algorithm (GA)", "Lowest average delay in 6 out of 6 tests (up to 39.3% faster than Random)."),
            ("Greedy K-Center", "Locks onto central hubs in 0.03–0.21 ms with zero training, staying on the optimal Pareto curve 100% of the time."),
            ("Why K-Means Struggled at k = 2", "Flat 2D zones distort hub-and-spoke hops. All methods kept 100% backup safety (no single bridges)."),
        ],
        "say": "On static hub-and-spoke BA maps in Figure 4.3, remember: bottom-left is best. GA won lowest delay in all 6 tests, while Greedy K-Center locked onto the central hubs in under 0.21 milliseconds with zero training. K-Means struggled slightly at k=2 because flat clusters distort hub hops, and every method kept 100% link-cut safety.",
    },
    {
        "num": 17,
        "title": "Slide 17: Chapter 4 — Static Results: Flat Geographic Maps (Waxman)",
        "about": "Shows who wins on city-grid maps (Figure 4.4): Spatial K-Means shines, and sparse bridges cause partial disconnections.",
        "points": [
            ("Genetic Algorithm (GA)", "Again wins lowest average delay in 6 out of 6 tests (up to 55.3% faster than Random)."),
            ("Spatial K-Means Shines", "Because links match physical geography, K-Means nearly ties GA (1.998 ms vs. 1.879 ms at N = 20, k = 5) in just 3.2–8.1 ms!"),
            ("Watch Out for Bridge Cables!", "Unlike BA hubs, sparse Waxman maps have fragile single-cable 'dead-end' branches—when cut, backup reachability drops to 94.5%–98.8%."),
        ],
        "say": "On flat geographic Waxman maps in Figure 4.4, Spatial K-Means shines—matching GA within a hair at 1.998 versus 1.879 milliseconds in just 3 to 8 milliseconds! GA again won all 6 cells. Importantly, sparse Waxman graphs contain fragile bridge links, dropping N-1 reachability to 94.5%–98.8% when cut.",
    },
    {
        "num": 18,
        "title": "Slide 18: Chapter 4 — The Big Verdict: 300-Run Statistics & 3D Pareto",
        "about": "Brings all 300 experiments together with ANOVA statistics and the 3D Pareto chart (Figure 4.5).",
        "points": [
            ("300-Run ANOVA Proof (Table 4.4b)", "Algorithm choice (p < 0.0001, d = 1.42) and network shape/size (p < 0.0001) both strongly affect latency."),
            ("AI vs. K-Means (p = 0.68)", "A t-test shows t = 0.42, p = 0.68—statistically NO real latency difference between trained AI and simple K-Means on static maps!"),
            ("3D Pareto Verdict (Figure 4.5)", "Once training time (58–1,086 ms tabular RL; 11–21 s DQN) is included, AI is pushed behind GA, K-Means, and Greedy. We reject H_01 and confirm H_11!"),
        ],
        "say": "Slide 18 gives the formal statistical verdict across all 300 runs. ANOVA confirms algorithm and topology strongly matter (p < 0.0001). Crucially, comparing DQN against simple K-Means gives p = 0.68—no statistically significant latency difference! In 3D (Figure 4.5), counting training time pushes AI behind classic heuristics, confirming Hypothesis H11.",
    },
    {
        "num": 19,
        "title": "Slide 19: Chapter 4 — Real Linux Emulation Test (Mininet & OVS)",
        "about": "Proves math rankings hold up under real Linux OpenFlow pings—and explains the '2-Second Gate Test'.",
        "points": [
            ("Exact Rank Match (ρ = +1.00)", "Real Mininet ping round-trip times ranked all 5 algorithms in the exact same order: 1) GA (2.718 ms), 2) K-Means (2.852 ms avg, best 5.764 ms tail), 3) Greedy (2.934 ms), 4) RL/DQN (3.056 ms), 5) Random (3.374 ms)."),
            ("2-Second Gate Test (Table 4.6)", "Cleaning up Linux OpenFlow switches (mn -c) takes 1.99 s per episode (2.88 s total). Training 1,000 episodes inside Mininet would waste ~48 minutes per seed!"),
        ],
        "say": "In Mininet OpenFlow emulation on Internet2 (Table 4.5), real ping times matched our graph rankings with a perfect +1.00 correlation: GA was fastest overall at 2.72 ms, and K-Means had the best worst-case tail delay at 5.76 ms—both beating RL at 3.06 ms. Our 2-Second Gate Test in Table 4.6 also proved why we don't train AI inside Mininet: switch teardown takes 2 seconds per episode, which would waste 48 minutes per run.",
    },
    {
        "num": 20,
        "title": "Slide 20: Chapter 4 — What If Links Keep Failing? (1,000-State Churn)",
        "about": "Tests dynamic networks where links break and recover 100 times in a row, finding the exact AI break-even point.",
        "points": [
            ("How the Churn Test Worked", "Pre-trained DQN once offline (772.8 ms on Internet2; 921.7 ms on ATT-MPLS), then updated placements in 0.021–0.026 ms per link change without retraining."),
            ("Break-Even Point (Table 4.6B)", "AI finally pays back its training cost after 59–65 link changes vs. GA, and 146–208 changes vs. K-Means."),
            ("Important Caveat", "Even after breaking even on compute time, GA (1.45–2.32 ms) and Greedy (0.05–0.07 ms/cut) still achieve lower post-failure delay than DQN (2.29–2.93 ms)."),
        ],
        "say": "What if links keep breaking and recovering over time? Table 4.6B tests 1,000 dynamic churn states across 100 link changes. Pre-trained DQN updates in 0.021 to 0.026 ms per shift, breaking even against GA after 59 to 65 changes and against K-Means after 146 to 208 changes. However, GA and Greedy still deliver lower post-failure latency.",
    },
    {
        "num": 21,
        "title": "Slide 21: Chapter 4 — Simple Decision Guide for Engineers (N ≤ 50)",
        "about": "Turns all your research into a clear 4-rule cheat sheet and flowchart (Figure 4.6) for network engineers.",
        "points": [
            ("Rule 1 — Flat Regional Map (Static)", "Use Spatial K-Means (fast 3–8 ms, best worst-case RTT 5.76 ms)."),
            ("Rule 2 — Hub-and-Spoke Core (Static)", "Use Greedy K-Center (near-instant < 0.21 ms, zero training)."),
            ("Rule 3 — Offline Network Planning", "Use Genetic Algorithm (best average latency 2.72 ms RTT)."),
            ("Rule 4 — High-Churn Live Networks (> 60–208 shifts)", "Use Pre-Trained DQN (0.02 ms live updates), unless Greedy already meets your latency goal."),
        ],
        "say": "Slide 21 turns our findings into four practical rules in Figure 4.6 and Table 4.7 for networks up to 50 switches. Use K-Means for flat geographic meshes, Greedy K-Center for instant hub-and-spoke placement, GA for offline capacity planning, and pre-trained DQN only when the topology changes more than 60 to 208 times without retraining.",
    },
    {
        "num": 22,
        "title": "Slide 22: Chapters 4 & 5 — Limitations, Contributions & Future Work",
        "about": "Honestly states the boundaries of your study, your main contributions, and next steps for Master's research.",
        "points": [
            ("Honest Limitations (Sec. 4.3)", "Results are bounded to N ≤ 50 switches, single-link (N − 1) cuts on a single-host Mininet emulator, and a fixed MLP size (N → 64 → 64 → N) that can't jump zero-shot to bigger maps."),
            ("Contributions (Sec. 5.1–5.3)", "Proved training vs. inference time must be separated, showed topology shape dictates the winning heuristic, and built a reproducible decision framework."),
            ("Future Work (Sec. 5.4)", "Replace fixed MLPs with Graph Neural Networks (GNNs) to scale to 100–500 nodes with live traffic loads."),
        ],
        "say": "In Chapter 5, we state our scope honestly: our findings apply to networks up to 50 switches, single-link failures, and a fixed-input MLP architecture. Our main contribution is showing that separating training from inference time changes the verdict completely. For future work, replacing MLPs with Graph Neural Networks can scale this to 100–500 nodes.",
    },
    {
        "num": 23,
        "title": "Slide 23: References, Appendices (A–C) & SATNAC 2026 Outputs",
        "about": "Points to your 2021–2026 references, Appendices A–C, SATNAC paper, and poster.",
        "points": [
            ("100% Current References (pp. 40–41)", "All citations are up-to-date 2021–2026 peer-reviewed IEEE/SDN sources."),
            ("Appendices A–C (pp. 42–48)", "Appendix A = exact software/seed manifest; Appendix B = full 60-cell benchmark table; Appendix C = Python Mininet emulation code."),
            ("Extra Deliverables", "7-page SATNAC 2026 IEEE conference paper and official UNIZULU Research Poster."),
        ],
        "say": "Slide 23 highlights our supporting materials: our 2021-to-2026 peer-reviewed reference list, Appendices A through C with full configuration manifests, raw 60-cell data, and Mininet code, plus our SATNAC 2026 conference paper and research poster.",
    },
    {
        "num": 24,
        "title": "Slide 24: Thank You! Questions Welcome & Live Demonstration",
        "about": "Closes your defense warmly, thanks Prof. Mudali, Mr. Zwane & the panel, and shares your live deployed demo link.",
        "points": [
            ("Thank You & Q&A", "Formally invites questions from Prof. Mudali, Mr. Zwane, and the examination panel."),
            ("Live Deployed Demonstration", "Points examiners to https://ai-sdn-controller-placement.ai.studio/ where they can interactively explore the benchmark live."),
        ],
        "say": "Thank you very much, Prof. Mudali, Mr. Zwane, and members of the examination panel, for your time and attention. If you would like to see the benchmark in action, we have also deployed a live interactive demonstration at ai-sdn-controller-placement.ai.studio. I am now happy to take any questions.",
    },
]


def _set_cell_bg(cell, hex_color: str):
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{hex_color}"/>')
    tc_pr.append(shd)


def _set_cell_margins(cell, top=80, bottom=80, left=140, right=140):
    tc_pr = cell._tc.get_or_add_tcPr()
    tc_mar = OxmlElement("w:tcMar")
    for side, val in (("top", top), ("bottom", bottom), ("left", left), ("right", right)):
        node = OxmlElement(f"w:{side}")
        node.set(qn("w:w"), str(val))
        node.set(qn("w:type"), "dxa")
        tc_mar.append(node)
    tc_pr.append(tc_mar)


def build_guide():
    doc = docx.Document()

    # Configure A4 Portrait with tight, clean margins so 1 slide = 1 page
    section = doc.sections[0]
    section.page_width = Inches(8.27)
    section.page_height = Inches(11.69)
    section.left_margin = Inches(0.5)
    section.right_margin = Inches(0.5)
    section.top_margin = Inches(0.4)
    section.bottom_margin = Inches(0.4)

    normal_style = doc.styles["Normal"]
    normal_style.font.name = "Arial"
    normal_style.font.size = Pt(9.5)
    normal_style.font.color.rgb = DARK

    for idx, slide in enumerate(SLIDES_GUIDE):
        num = slide["num"]
        img_path = PREVIEW_DIR / f"slide_{num:02d}_preview.png"

        # 1. Navy Header Banner Table
        tbl = doc.add_table(rows=1, cols=1)
        tbl.autofit = False
        cell = tbl.cell(0, 0)
        cell.width = Inches(7.27)
        _set_cell_bg(cell, "002B5B")
        _set_cell_margins(cell, top=70, bottom=70, left=140, right=140)
        hp = cell.paragraphs[0]
        hp.paragraph_format.space_before = Pt(0)
        hp.paragraph_format.space_after = Pt(0)
        hr = hp.add_run(slide["title"])
        hr.bold = True
        hr.font.name = "Arial"
        hr.font.size = Pt(11.5)
        hr.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)

        # 2. Slide Preview Image
        p_img = doc.add_paragraph()
        p_img.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p_img.paragraph_format.space_before = Pt(6)
        p_img.paragraph_format.space_after = Pt(6)
        if img_path.exists():
            p_img.add_run().add_picture(str(img_path), width=Inches(6.55))

        # 3. What This Slide Is About
        p_about = doc.add_paragraph()
        p_about.paragraph_format.space_before = Pt(2)
        p_about.paragraph_format.space_after = Pt(4)
        p_about.paragraph_format.line_spacing = 1.12
        r_lbl = p_about.add_run("What This Slide Is About: ")
        r_lbl.bold = True
        r_lbl.font.color.rgb = NAVY
        r_lbl.font.size = Pt(9.5)
        r_txt = p_about.add_run(slide["about"])
        r_txt.font.size = Pt(9.5)

        # 4. Plain-English Breakdown Bullets
        p_hdr = doc.add_paragraph()
        p_hdr.paragraph_format.space_before = Pt(2)
        p_hdr.paragraph_format.space_after = Pt(2)
        rh = p_hdr.add_run("Plain-English Breakdown:")
        rh.bold = True
        rh.font.color.rgb = NAVY
        rh.font.size = Pt(9.5)

        for label, desc in slide["points"]:
            bp = doc.add_paragraph()
            bp.paragraph_format.left_indent = Inches(0.18)
            bp.paragraph_format.first_line_indent = Inches(-0.12)
            bp.paragraph_format.space_before = Pt(0)
            bp.paragraph_format.space_after = Pt(2.5)
            bp.paragraph_format.line_spacing = 1.12
            r_b = bp.add_run("• ")
            r_b.bold = True
            r_b.font.color.rgb = GOLD
            r_b.font.size = Pt(9.2)
            r_k = bp.add_run(f"{label}: ")
            r_k.bold = True
            r_k.font.color.rgb = DARK
            r_k.font.size = Pt(9.2)
            r_v = bp.add_run(desc)
            r_v.font.color.rgb = DARK
            r_v.font.size = Pt(9.2)

        # 5. Shaded "How to Say It Out Loud" Box
        say_tbl = doc.add_table(rows=1, cols=1)
        say_tbl.autofit = False
        sc = say_tbl.cell(0, 0)
        sc.width = Inches(7.27)
        _set_cell_bg(sc, "F1F5F9")
        _set_cell_margins(sc, top=70, bottom=70, left=120, right=120)
        sp = sc.paragraphs[0]
        sp.paragraph_format.space_before = Pt(0)
        sp.paragraph_format.space_after = Pt(0)
        sp.paragraph_format.line_spacing = 1.14
        r_sl = sp.add_run("How to Say It Out Loud: ")
        r_sl.bold = True
        r_sl.font.color.rgb = NAVY
        r_sl.font.size = Pt(9.2)
        r_st = sp.add_run(f"\"{slide['say']}\"")
        r_st.italic = True
        r_st.font.color.rgb = MUTED
        r_st.font.size = Pt(9.2)

        if idx < len(SLIDES_GUIDE) - 1:
            doc.add_page_break()

    doc.save(str(OUT_DOCX))
    print(f"[OK] Saved DOCX: {OUT_DOCX}")

    subprocess.run(
        [
            "libreoffice",
            "-env:UserInstallation=file:///tmp/lo_profile",
            "--headless",
            "--convert-to",
            "pdf",
            "--outdir",
            str(DISS_DIR),
            str(OUT_DOCX),
        ],
        check=True,
    )
    print(f"[OK] Exported PDF: {OUT_PDF}")


if __name__ == "__main__":
    build_guide()
