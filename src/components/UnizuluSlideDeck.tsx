import React, { useState } from 'react';
import { AlgorithmResult, NetworkGraph } from '../types';
import { UnizuluWaveSvgBackground } from './UnizuluOfficialWave';
import { UnizuluOfficialSeal } from './UnizuluLogo';
import { ChevronLeft, ChevronRight, Eye, Layers, Image as ImageIcon, Monitor } from 'lucide-react';

interface UnizuluSlideDeckProps {
  graph: NetworkGraph;
  results: AlgorithmResult[];
  effectiveBudget: number;
  seed: number;
}

interface DefenseSlideItem {
  id: number;
  chapterTag: string;
  title: string;
  subtitle: string;
  simplifiedPreviewImg: string;
  fullPreviewImg?: string;
  bullets: { heading: string; detail: string }[];
  speakerScript: string;
}

export const OFFICIAL_22_DEFENSE_SLIDES: DefenseSlideItem[] = [
  {
    id: 1,
    chapterTag: 'Front Matter (pp. i–iii) · UNIZULU BSc Honours Defense',
    title: 'Where Should Network Brains Live? Benchmarking AI vs. Classic Heuristics in SDN',
    subtitle: 'Thabang Nhlokoma Buthelezi (230011908) · Supervisors: Prof. P. Mudali (UNIZULU) & Mr. S. Zwane (CSIR)',
    simplifiedPreviewImg: '/figures/unizulu_slides_simplified_preview/slide_01_preview.png',
    fullPreviewImg: '/figures/unizulu_slides_preview/slide_01_preview.png',
    bullets: [
      {
        heading: 'Dissertation Title',
        detail: 'Decision-Grade Multi-Objective Benchmarking of AI and Heuristic Controller Placement in Multi-Site Software Defined Networks (University of Zululand, 2026).',
      },
      {
        heading: 'Core Research Question',
        detail: 'When does Deep Reinforcement Learning (PyTorch AP-DQN) genuinely justify its training cost over fast classical heuristics (GA, K-Means, Greedy K-Center)?',
      },
    ],
    speakerScript:
      "Good morning Prof. Mudali, Mr. Zwane, and members of the examination panel. My name is Thabang Nhlokoma Buthelezi, and today I am presenting my Honours mini-dissertation in Computer Science at the University of Zululand. Before I begin, I want to acknowledge my supervisors, Prof. Mudali and Mr. Zwane, for their guidance, as well as my family and the Department of Computer Science for their support. In simple terms, my research asks one practical question: when a large network uses Software Defined Networking, we have to choose where to place the smart 'brains'—called controllers—across the network. Today, many researchers say Artificial Intelligence and Deep Reinforcement Learning should make that decision. My study tested AI head-to-head against classic, simple math-based rules across 300 experiments, real Linux network emulation, and 1,000 link failures—to find out when AI is worth the effort, and when simple rules actually work better.",
  },
  {
    id: 2,
    chapterTag: 'Abstract (p. ix) · Presentation Roadmap',
    title: 'Presentation Roadmap & Research in 30 Seconds',
    subtitle: 'Complete Dissertation Coverage (Chapters 1–5 & Appendices A–C)',
    simplifiedPreviewImg: '/figures/unizulu_slides_simplified_preview/slide_02_preview.png',
    fullPreviewImg: '/figures/unizulu_slides_preview/slide_02_preview.png',
    bullets: [
      {
        heading: 'Chapters 1–3: Problem, 2021–2026 Literature Gap & Fair Testbed',
        detail: '6 networks (Internet2, ATT-MPLS, BA-20/50, Waxman-20/50), 5 algorithms, strict separation of training (ω_train) vs. inference (τ_inf).',
      },
      {
        heading: 'Chapters 4–5: 300-Run Factorial, Mininet Emulation & 1,000-State Link Churn',
        detail: 'On stable networks (N ≤ 50), classic methods beat or tie AI with zero training wait. Pre-trained AI only pays off after 59–208 link changes.',
      },
    ],
    speakerScript:
      "Let me give you a quick map of today's talk—and the whole story in 30 seconds. My presentation follows all five chapters of my signed dissertation plus the appendices. First, in Chapters 1 and 2, I will explain what Software Defined Networking is, why choosing controller locations is tricky, and the gap we spotted in recent 2021-to-2026 papers. Second, in Chapter 3, I will show how we built a fair testbed comparing five algorithms across six networks. Third, in Chapter 4, I will share what our numbers actually proved—both on static networks, inside real Mininet Linux emulation, and when links keep failing. Finally, in Chapter 5, I will give engineers a clear, practical guide on which tool to pick. Here is the main headline before we even start: on normal, stable networks up to 50 switches, classic algorithms beat or match Deep Reinforcement Learning without wasting 11 to 21 seconds on neural training. AI only earns back its training time when the network changes repeatedly—between 59 and 208 times.",
  },
  {
    id: 3,
    chapterTag: 'Chapter 1 (Sec. 1.1–1.2) · SDN Context',
    title: 'What is SDN & Why Controller Placement Matters?',
    subtitle: 'Separating the Network "Brains" (Controllers) from the "Roads" (Switches)',
    simplifiedPreviewImg: '/figures/unizulu_slides_simplified_preview/slide_03_preview.png',
    fullPreviewImg: '/figures/unizulu_slides_preview/slide_03_preview.png',
    bullets: [
      {
        heading: '1. Speed — Propagation Latency L(P)',
        detail: 'How fast switches get forwarding instructions from their nearest controller in milliseconds.',
      },
      {
        heading: '2. Backup Safety — Single-Link Survivability (Reach_avg)',
        detail: 'If 1 fiber cable gets cut (N-1 failure), what percentage of switches can still reach a controller?',
      },
      {
        heading: '3. Compute Time — Training (ω_train) vs. Inference (τ_inf)',
        detail: 'How long it takes to train the model offline vs. run a live placement decision online.',
      },
    ],
    speakerScript:
      "Chapter 1 sets the stage. In traditional networks, every router makes its own forwarding decisions, which makes wide-area management slow and messy. Software Defined Networking—or SDN—fixes that by separating the 'brains', called controllers, from the 'roads', which are the switches. Whenever a switch sees unfamiliar traffic, it asks its controller what to do. Now, imagine you run a national network across 20 or 50 cities. You can think of placing controllers just like placing ambulance or fire stations across a country: if you only put one station in one city, everyone far away waits too long—and if a bridge washes out, whole towns get cut off. So we deploy k controllers across the network. That choice controls three things we measure in this study: first, Speed—how many milliseconds messages take to travel; second, Backup Safety—if one fiber cable breaks, what percentage of switches stay connected; and third, Compute Time—how long the algorithm takes to find the answer.",
  },
  {
    id: 4,
    chapterTag: 'Chapter 1 (Sec. 1.3) · Problem Statement',
    title: 'The Problem: 4 Blind Spots in Prior Research',
    subtitle: 'Why Network Planners Were Confused About AI vs. Classic Heuristics',
    simplifiedPreviewImg: '/figures/unizulu_slides_simplified_preview/slide_04_preview.png',
    fullPreviewImg: '/figures/unizulu_slides_preview/slide_04_preview.png',
    bullets: [
      {
        heading: 'Blind Spot 1 & 2: Hiding AI Training Time & Single-Seed Runs',
        detail: 'Papers brag about < 1 ms neural inference while hiding 11–21 seconds of training time, often tested on just 1 lucky random seed.',
      },
      {
        heading: 'Blind Spot 3 & 4: Ignoring Broken Links & No Practical Guide',
        detail: 'Optimizing speed alone leaves switches stranded behind single bridge cables, with no clear rule on when to use simple math vs. AI.',
      },
    ],
    speakerScript:
      "In Section 1.3 of Chapter 1, we identified four major blind spots in existing research. First, many recent AI papers report that a trained Deep Q-Network picks controller locations in under a millisecond—which sounds amazing—but they completely hide the 11 to 21 seconds of training time required beforehand. Comparing an already-trained AI to a classic algorithm that solves the problem from scratch in 5 milliseconds isn't a fair comparison! Second, many studies run only one random seed on one map, instead of running balanced multi-seed tests. Third, optimizing only for speed can leave switches stranded behind a single fragile bridge cable. And fourth, because of these gaps, network engineers have had no clear decision rule for when to use simple heuristics and when to actually use AI.",
  },
  {
    id: 5,
    chapterTag: 'Chapter 1 (Sec. 1.4–1.5) · Aim & 7 Objectives',
    title: 'Our Goal, 7 Objectives & Scientific Significance',
    subtitle: 'Three Structured Stages: Build, Test & Compare, Verify & Guide (N ≤ 50)',
    simplifiedPreviewImg: '/figures/unizulu_slides_simplified_preview/slide_05_preview.png',
    fullPreviewImg: '/figures/unizulu_slides_preview/slide_05_preview.png',
    bullets: [
      {
        heading: 'Stage A (Obj. 1–2): Automated Testbed & 5 Fair Contenders',
        detail: 'Unified Python benchmark across Internet2, ATT-MPLS, Barabási-Albert, and Waxman graphs with 22/22 passing unit tests.',
      },
      {
        heading: 'Stage B & C (Obj. 3–7): 10-Run AI Audit, 300-Run ANOVA, Mininet & 1,000 Link Cuts',
        detail: 'Map 3D Pareto fronts, validate in Linux Open vSwitch emulation, and establish a 4-rule engineering decision framework.',
      },
    ],
    speakerScript:
      "Section 1.4 defines our main goal and seven specific objectives. To keep them easy to follow, our seven objectives fall into three clear stages. First, Stage A—Objectives 1 and 2: build a clean, automated Python pipeline and implement all five algorithms under the exact same rules. Second, Stage B—Objectives 3, 4, and 5: verify that our Deep Q-Network actually learns steadily across 10 independent runs, run a balanced 300-experiment comparison across different network shapes, and map the 3D trade-offs between speed, reliability, and compute time. Third, Stage C—Objectives 6 and 7: double-check our rankings inside a live Mininet OpenFlow emulator, measure dynamic link failures, and turn everything into a clear decision chart for network engineers up to 50 switches.",
  },
  {
    id: 6,
    chapterTag: 'Chapter 2 (Sec. 2.1–2.2) · SDN Architecture & NP-Hardness',
    title: 'How SDN Works & Why Placement Is Mathematically Hard',
    subtitle: 'Combinatorial Explosion of the Controller Placement Problem (CPP)',
    simplifiedPreviewImg: '/figures/unizulu_slides_simplified_preview/slide_06_preview.png',
    fullPreviewImg: '/figures/unizulu_slides_preview/slide_06_preview.png',
    bullets: [
      {
        heading: 'Three SDN Planes (Data, Control, Application)',
        detail: 'Open vSwitch forwards packets in the Data Plane while querying Ryu/ONOS controllers over OpenFlow.',
      },
      {
        heading: 'NP-Hard Combinatorial Growth',
        detail: 'At N=20, k=3 there are 1,140 combinations; at N=50, k=5 there are 2,118,760 combinations—requiring smart heuristics or AI.',
      },
    ],
    speakerScript:
      "Turning to Chapter 2, Section 2.1 explains how SDN splits a network into three layers: the Data Plane where switches move packets, the Control Plane where controllers act as the central brains, and the Application Plane for network policies. Whenever a switch gets a new type of traffic, it sends a 'Packet-In' request to its controller and waits for instructions. Now, Section 2.2 explains why placing those controllers is mathematically hard—in computer science, it is NP-hard. On a 20-node network with 3 controllers, there are 1,140 combinations. Jump to 50 nodes and 5 controllers, and there are over 2.1 million combinations! Because brute-force checking doesn't scale, engineers rely on smart algorithms to optimize either average delay or worst-case delay.",
  },
  {
    id: 7,
    chapterTag: 'Chapter 2 (Sec. 2.3–2.6) · Algorithm Families & Survivability',
    title: 'The 3 Algorithm Families & Single-Link Cut Safety',
    subtitle: 'Constructive Heuristics, Evolutionary Search, and Deep Reinforcement Learning',
    simplifiedPreviewImg: '/figures/unizulu_slides_simplified_preview/slide_07_preview.png',
    fullPreviewImg: '/figures/unizulu_slides_preview/slide_07_preview.png',
    bullets: [
      {
        heading: '1. Constructive Heuristics & 2. Evolutionary GA',
        detail: 'Greedy K-Center (farthest-first hubs), Spatial K-Means (regional centroids), and Genetic Algorithm (40-generation evolution).',
      },
      {
        heading: '3. Deep Q-Network (DQN) & Bridge-Link Survivability',
        detail: 'PyTorch neural agent trained with replay memory; N-1 test cuts each fiber link one at a time to expose fragile bridge links.',
      },
    ],
    speakerScript:
      "Sections 2.3 through 2.6 review the three families of placement algorithms. First are classic heuristics: Greedy K-Center spreads controllers far apart to protect edge switches, while Spatial K-Means clusters nearby cities together, just like choosing regional warehouse hubs. Second is evolutionary search, specifically a Genetic Algorithm that tests a population of solutions and combines the best ones over generations. Third is Deep Reinforcement Learning—like Deep Q-Networks—which tries placements, gets a reward score, and updates neural weights over hundreds of episodes. Section 2.6 highlights a critical real-world check: single-link survivability. If a graph has 'bridge links'—meaning only one cable connects a branch of the network—cutting that one cable isolates those switches from their controller.",
  },
  {
    id: 8,
    chapterTag: 'Chapter 2 (Sec. 2.7, Table 2.1) · 2021–2026 Literature Synthesis',
    title: 'What Was Missing in Recent Studies (2021–2026 Gap)',
    subtitle: 'First Benchmark Unifying Latency, Exact N-1 Cuts, Train/Inference Split & 5-Way Mininet',
    simplifiedPreviewImg: '/figures/unizulu_slides_simplified_preview/slide_08_preview.png',
    fullPreviewImg: '/figures/unizulu_slides_preview/slide_08_preview.png',
    bullets: [
      {
        heading: 'Prior Studies (Mohanty 2021; Wang 2021; Benoudifa 2023; Kurra 2025; Farahi 2026)',
        detail: 'Evaluated latency or DRL in isolation, but none separated ω_train from τ_inf while testing exact N-1 survivability and 5-way Mininet.',
      },
      {
        heading: 'This Study (Buthelezi, UNIZULU 2026)',
        detail: 'Closes all four methodological columns simultaneously across 5 algorithm families and 6 canonical/synthetic topologies.',
      },
    ],
    speakerScript:
      "Section 2.7 summarizes 2021-to-2026 studies in Table 2.1. Look how easy this is to read: prior studies each looked at one or two pieces of the puzzle. Classical works like Mohanty (2021) checked speed, and Wang and Chen (2021) checked link failures. Newer AI papers like Benoudifa (2023), Kurra (2025), and Farahi (2026) focused on neural networks—but NOT A SINGLE ONE cleanly separated offline training time from online inference speed, while also testing single-link survivability and real 5-way Mininet emulation together. Our study fills all four columns at once.",
  },
  {
    id: 9,
    chapterTag: 'Chapter 3 (Sec. 3.1, Fig. 3.1) · Study Design & Hypotheses',
    title: 'Our Study Design & Two Clear Hypotheses (α = 0.05)',
    subtitle: 'Strict Algorithmic Isolation ("No Cross-Seeding") & CPU Thermal Cooldown Controls',
    simplifiedPreviewImg: '/figures/unizulu_slides_simplified_preview/slide_09_preview.png',
    fullPreviewImg: '/figures/unizulu_slides_preview/slide_09_preview.png',
    bullets: [
      {
        heading: 'Null Hypothesis (H_01)',
        detail: 'AI does not beat classic heuristics in overall static placement quality on small-to-medium WANs (N ≤ 50).',
      },
      {
        heading: 'Alternative Hypothesis (H_11)',
        detail: 'AI achieves competitive latency, but its multi-second training tax leaves it Pareto-dominated on static topologies.',
      },
    ],
    speakerScript:
      "Moving to Chapter 3, Figure 3.1 shows our research workflow. In the top-right box, our testbed loops through real and synthetic networks for 2, 3, and 5 controllers—with built-in CPU thermal cooldown pauses so hardware heat never distorts timing measurements. Notice the badge at the top: 'No cross-seeding.' That means we never feed classic answers to the AI as a cheat sheet; the AI learns completely from scratch on the green track while classic heuristics run cleanly on the blue track. Both tracks feed into Phase 3 statistics and Phase 4 recommendations at the bottom. We tested two simple hypotheses: first, whether AI beats heuristics at all; and second, whether AI's training time makes it less practical on static networks.",
  },
  {
    id: 10,
    chapterTag: 'Chapter 3 (Sec. 3.2, Table 3.1) · Benchmark Topologies',
    title: 'The 6 Networks We Tested: Carrier WANs, Hubs & Grids',
    subtitle: 'Testing Airline-Style Hub-and-Spoke (BA) vs. Flat City Road Grids (Waxman)',
    simplifiedPreviewImg: '/figures/unizulu_slides_simplified_preview/slide_10_preview.png',
    fullPreviewImg: '/figures/unizulu_slides_preview/slide_10_preview.png',
    bullets: [
      {
        heading: 'Real-World Carrier Backbones: Internet2 (N=20, M=26) & ATT-MPLS (N=21, M=54)',
        detail: 'North American research and commercial MPLS carrier topologies anchored to Heller et al. (2012).',
      },
      {
        heading: 'Synthetic Scaling: Barabási-Albert (BA-20 / BA-50) & Waxman (WX-20 / WX-50)',
        detail: 'Scale-free preferential attachment hubs vs. planar random geometric meshes with degree-1 leaves and bridge cables.',
      },
    ],
    speakerScript:
      "Section 3.2 describes the six networks we tested in Table 3.1. First, we included two real-world wide-area backbones: Internet2, a sparser US research network, and ATT-MPLS, a tightly meshed commercial carrier network with plenty of alternate routes. Then, to test scale safely, we generated two synthetic network families at both 20 and 50 nodes. Barabási-Albert—or BA—creates 'hub-and-spoke' networks just like major airlines, where a few busy hubs connect everyone. Waxman creates flat geographic meshes like city roads, where switches connect mostly to nearby neighbors. Testing both shapes is crucial because what works on a hub-and-spoke network can struggle on a flat geographic map.",
  },
  {
    id: 11,
    chapterTag: 'Chapter 3 (Sec. 3.3, Fig. 3.2) · System Architecture',
    title: 'Meet the 5 Algorithms & Unified System Design',
    subtitle: 'Random, Greedy K-Center, Spatial K-Means, Genetic Algorithm & PyTorch AP-DQN',
    simplifiedPreviewImg: '/figures/unizulu_slides_simplified_preview/slide_11_preview.png',
    fullPreviewImg: '/figures/unizulu_slides_preview/slide_11_preview.png',
    bullets: [
      {
        heading: '4 Classical & Metaheuristic Baselines',
        detail: 'Random floor, Greedy K-Center (2-approx), Spatial K-Means (Lloyd clustering), and GA (P=50, G=40, tournament elitism).',
      },
      {
        heading: 'PyTorch AP-DQN Replication (Farahi et al., 2026)',
        detail: 'Neural architecture N → 64 → 64 → N with experience replay (10,000 steps) and composite Latency + Reliability reward.',
      },
    ],
    speakerScript:
      "Section 3.3 and Figure 3.2 show our system architecture and the five algorithms we built inside one unified Python codebase. First is Random, which simply guesses locations to give us a baseline floor. Second is Greedy K-Center, which spreads controllers as far apart as possible so no edge switch is left stranded. Third is Spatial K-Means, which splits the map into balanced regions and picks the center node of each zone. Fourth is our Genetic Algorithm, which evolves candidate placements over generations. Fifth is our Deep Q-Network—built in PyTorch using the exact 2026 AP-DQN neural architecture of Farahi et al., with two 64-neuron hidden layers and a composite reward scoring both speed and backup safety.",
  },
  {
    id: 12,
    chapterTag: 'Chapter 3 (Sec. 3.4–3.6) · Fairness, Caching & Ethics',
    title: 'Fairness Controls, SHA-256 Graph Caching & Ethics',
    subtitle: '60-Cell Factorial Matrix (300 Runs) & 46.4% Faster Exact N-1 Verification',
    simplifiedPreviewImg: '/figures/unizulu_slides_simplified_preview/slide_12_preview.png',
    fullPreviewImg: '/figures/unizulu_slides_preview/slide_12_preview.png',
    bullets: [
      {
        heading: 'SHA-256 Connected-Component Cache',
        detail: 'Accelerates N-1 link-cut survivability checks by 46.4% (21.26 s → 11.40 s) with 10⁻⁹ numerical parity against exact Dijkstra.',
      },
      {
        heading: 'Verification & UNIZULU Ethics Compliance',
        detail: '22/22 automated unit tests passing; strictly non-human computational simulation using public and synthetic graphs.',
      },
    ],
    speakerScript:
      "Sections 3.4 through 3.6 explain how we kept every test fair, fast, and scientifically rigorous. We scored every placement on three axes: delay speed, single-link failure survivability, and compute time—always separating offline training from online execution. For our main factorial test in Table 3.3, we ran 5 algorithms across 2 network types, 2 sizes, 3 controller budgets, and 5 random seeds, giving 300 controlled runs. Because checking every single-link cut across thousands of AI training episodes is computationally heavy, we engineered a SHA-256 topology cache that made training 46.4% faster while matching exact math to 9 decimal places. Finally, 22 automated unit tests verify our code, and everything uses public and synthetic graphs with zero human-subject risks.",
  },
  {
    id: 13,
    chapterTag: 'Chapter 4 (Sec. 4.1.1, Fig. 4.1) · AI Convergence Proof',
    title: 'Did Our AI Actually Learn? (1,000-Episode Proof)',
    subtitle: 'PyTorch DQN Convergence on Internet2 (N = 20, k = 3)',
    simplifiedPreviewImg: '/figures/unizulu_slides_simplified_preview/slide_13_preview.png',
    fullPreviewImg: '/figures/unizulu_slides_preview/slide_13_preview.png',
    bullets: [
      {
        heading: 'Rapid Policy Convergence in ~20 Episodes',
        detail: 'Reached 13.199 final mean reward (14.607 peak out of 15.0), discovering a 1.420 ms placement with 100% N-1 reliability.',
      },
      {
        heading: 'The Training Tax Catch (ω_train vs. τ_inf)',
        detail: 'Training 1,000 episodes required 21.26 s uncached (11.40 s cached) just so a single post-training decision could run in 0.029 ms.',
      },
    ],
    speakerScript:
      "Now we move into Chapter 4—our actual results! A fair question any examiner might ask is: 'If classic algorithms beat AI, did your AI actually learn properly?' Figure 4.1 proves that it did. Over 1,000 episodes on the Internet2 backbone, our PyTorch Deep Q-Network learns rapidly, stabilizing in about 20 episodes and climbing to a final average score of 13.2 out of 15, with a peak score of 14.6—giving 1.42 milliseconds delay and 100% single-link reachability. So the AI definitely learned! But look at the time cost: learning those 1,000 episodes took 21.26 seconds without caching—or 11.40 seconds with our SHA-256 cache—just so a single decision afterward could run in 0.029 milliseconds.",
  },
  {
    id: 14,
    chapterTag: 'Chapter 4 (Table 4.1, Fig. 4.2) · 10-Run Stability Audit',
    title: '10-Run AI Stability Check (Zero Cherry-Picking)',
    subtitle: '10,000 Total Episodes Across 5 Seeds × 2 Real Carrier Backbones',
    simplifiedPreviewImg: '/figures/unizulu_slides_simplified_preview/slide_14_preview.png',
    fullPreviewImg: '/figures/unizulu_slides_preview/slide_14_preview.png',
    bullets: [
      {
        heading: '0 out of 10 Divergent Runs (divergence_flag = False)',
        detail: 'Tested across Seeds 42, 123, 256, 512, and 1024 on both Internet2 and ATT-MPLS.',
      },
      {
        heading: 'Tight Multi-Seed Reward Consistency',
        detail: 'Internet2 Peak Score: 14.19 ± 0.06 (11.40 ms/ep cached); ATT-MPLS Peak Score: 14.85 ± 0.40 (19.22 ms/ep cached).',
      },
    ],
    speakerScript:
      "In AI research, people sometimes cherry-pick one lucky random seed that looked good. To avoid that completely, Figure 4.2 and Table 4.1 audit our Deep Q-Network across 5 different random seeds on both Internet2 and ATT-MPLS—a total of 10,000 training episodes. Every single run converged smoothly with zero crashes or divergent behavior, scoring consistently around 14.2 on Internet2 and 14.85 on ATT-MPLS. That proves our AI setup is completely reliable and fair before we pit it against the classic algorithms.",
  },
  {
    id: 15,
    chapterTag: 'Chapter 4 (Table 4.2, Fig. 4.3) · Scale-Free BA Results',
    title: 'Static Results: Hub-and-Spoke Maps (Barabási-Albert)',
    subtitle: 'GA Wins Latency (6/6 Cells); Greedy K-Center Grabs Hubs in < 0.21 ms',
    simplifiedPreviewImg: '/figures/unizulu_slides_simplified_preview/slide_15_preview.png',
    fullPreviewImg: '/figures/unizulu_slides_preview/slide_15_preview.png',
    bullets: [
      {
        heading: 'Genetic Algorithm & Greedy K-Center Dominate BA Topologies',
        detail: 'GA achieves lowest latency in 6/6 cells (up to 39.3% gain); Greedy K-Center stays on the Pareto front 100% of the time in 0.03–0.21 ms.',
      },
      {
        heading: 'Why K-Means Struggled at k = 2 & Menger 100% Reachability',
        detail: '2D Euclidean centroids miss non-planar hub shortcuts at k=2. Because BA (m=2) is biconnected, all methods achieve 100% N-1 safety.',
      },
    ],
    speakerScript:
      "Now look at what happened when we tested static 'hub-and-spoke' Barabási-Albert networks in Table 4.2 and Figure 4.3. Two clear winners stood out. First, our Genetic Algorithm achieved the lowest average delay in all 6 out of 6 test cells, cutting latency by up to 39.3% compared to Random. Second, Greedy K-Center proved to be the superstar for instant speed: because BA networks have a few major central hubs, Greedy naturally grabs those hubs in under 0.21 milliseconds with zero training time! Meanwhile, Spatial K-Means occasionally stumbled when k=2 because flat 2D clusters miss how central hubs bridge across the graph. Importantly, because BA networks have redundant paths, every algorithm kept 100% reachability under single-link failures.",
  },
  {
    id: 16,
    chapterTag: 'Chapter 4 (Table 4.3, Fig. 4.4) · Planar Waxman Results',
    title: 'Static Results: Flat Geographic Maps (Waxman)',
    subtitle: 'Spatial K-Means Shines on Grids & Exposes Bridge-Cable Vulnerability',
    simplifiedPreviewImg: '/figures/unizulu_slides_simplified_preview/slide_16_preview.png',
    bullets: [
      {
        heading: 'GA Wins 6/6 Cells (Up to 55.3% Faster); K-Means Tracks Closely',
        detail: 'On planar grids (N=20, k=5), Spatial K-Means matches GA within 0.12 ms in just 3.2–8.1 ms execution time.',
      },
      {
        heading: 'Bridge-Link Survivability Drop (94.5%–98.8%)',
        detail: 'Sparse Waxman graphs contain degree-1 leaves and single-cable bridges—proving why N-1 survivability checks are essential.',
      },
    ],
    speakerScript:
      "On flat, geographic Waxman networks—shown in Table 4.3 and Figure 4.4—the story flips between our fast heuristics! Here, links connect nearby neighbors like streets on a map. Because distances match physical space, Spatial K-Means shines—coming within a hair of the Genetic Algorithm's delay in just 3 to 8 milliseconds! Once again, GA won lowest average latency across all 6 cells, cutting delay by up to 55.3% over Random. One huge practical finding on Waxman maps: unlike well-meshed backbones, Waxman graphs often have fragile 'bridge links' leading to outer nodes. When one of those bridge cables breaks, reachability drops from 100% down to between 94.5% and 98.8%—proving why single-link failure checks must never be ignored.",
  },
  {
    id: 17,
    chapterTag: 'Chapter 4 (Table 4.4b, Fig. 4.5) · 300-Run ANOVA & 3D Pareto',
    title: 'The Big Verdict: 300-Run Statistics & 3D Pareto Surface',
    subtitle: 'ANOVA F(4, 240) = 118.90 (p < 0.0001) & Static AI vs. K-Means Equivalence (p = 0.68)',
    simplifiedPreviewImg: '/figures/unizulu_slides_simplified_preview/slide_17_preview.png',
    bullets: [
      {
        heading: 'No Statistically Significant Difference Between AI & K-Means on Static Maps',
        detail: 'Two-sample t-test yields t(8) = 0.42, p = 0.68. Paying 11.4–21.3 seconds of DQN training yields zero static latency gain.',
      },
      {
        heading: '3D Pareto Frontier Confirms Alternative Hypothesis H_11',
        detail: 'When Latency, N-1 Reliability, and Total Compute Cost are plotted in 3D, GA, K-Means, and Greedy K-Center strictly dominate DRL.',
      },
    ],
    speakerScript:
      "Slide 17 brings all 300 synthetic runs together using formal statistics in Table 4.4b and our 3D trade-off chart in Figure 4.5. The Multi-Factor ANOVA confirms with over 99.99% confidence that algorithm choice, network topology, network size, and controller budget all strongly affect latency. Look at the crucial statistical test between Deep Q-Networks and simple K-Means on static maps: p = 0.68. In plain English, that means there is NO statistically significant difference in latency between our trained AI and simple K-Means! When you plot Speed, Reliability, and Total Compute Time together in 3D in Figure 4.5, classic heuristics and GA sit right at the front of the optimal frontier with zero training tax, leaving AI dominated on static networks—confirming our Alternative Hypothesis H11.",
  },
  {
    id: 18,
    chapterTag: 'Chapter 4 (Sec. 4.1.5, Table 4.5 & 4.6) · Mininet Emulation',
    title: 'Real Linux Emulation Test (Mininet & Open vSwitch)',
    subtitle: 'Perfect Rank Correlation (ρ = +1.00) & The "2-Second Gate Test"',
    simplifiedPreviewImg: '/figures/unizulu_slides_simplified_preview/slide_18_preview.png',
    bullets: [
      {
        heading: '5-Way Internet2 Emulation Ranking (Spearman ρ = +1.00)',
        detail: '1. GA (2.718 ms RTT) < 2. K-Means (2.852 ms; best 5.764 ms tail RTT) < 3. Greedy (2.934 ms) < 4. RL/DQN (3.056 ms) < 5. Random (3.374 ms).',
      },
      {
        heading: 'Why We Didn’t Train AI Live Inside Mininet (Table 4.6)',
        detail: 'OVS bridge teardown (mn -c) takes 1.99 s/episode (69% of 2.88 s cycle)—training 1,000 episodes live would waste ~48 min/seed.',
      },
    ],
    speakerScript:
      "Next, in Section 4.1.5, we tested whether our math rankings hold up in a real Linux network emulator using Mininet and Open vSwitch on Internet2. As Table 4.5 shows, the real round-trip ping times matched our Dijkstra rankings in exact order—a perfect +1.00 correlation! GA finished first at 2.72 milliseconds average RTT, Spatial K-Means came second at 2.85 milliseconds and achieved the lowest worst-case tail delay at 5.76 milliseconds, while both beat RL/DQN at 3.06 milliseconds. We also ran a '2-Second Gate Test' in Table 4.6 to explain why we trained the AI on graphs first instead of inside Mininet: tearing down Linux virtual switches after each episode took nearly 2 seconds—69% of the entire cycle! Training 1,000 episodes directly inside Mininet would spend 48 minutes per seed mostly restarting bridges instead of learning.",
  },
  {
    id: 19,
    chapterTag: 'Chapter 4 (Sec. 4.1.6, Table 4.6B) · Dynamic Link Churn',
    title: 'What If Links Keep Failing? (1,000-State Churn & Break-Even T*)',
    subtitle: 'Pre-Trained DQN Inference (0.021–0.026 ms/cut) vs. Per-Epoch Re-Optimization',
    simplifiedPreviewImg: '/figures/unizulu_slides_simplified_preview/slide_19_preview.png',
    bullets: [
      {
        heading: 'Exact Break-Even Horizon T* Across 100 Sequential Link Cuts',
        detail: 'Internet2: T* = 59.0 link changes vs. GA (145.8 vs. K-Means). ATT-MPLS: T* = 65.2 link changes vs. GA (207.6 vs. K-Means).',
      },
      {
        heading: 'Post-Churn Latency Caveat',
        detail: 'Even after compute break-even, GA (1.45–2.32 ms) and Greedy (0.05–0.07 ms/cut) still beat degree-vector DQN (2.29–2.93 ms) on delay.',
      },
    ],
    speakerScript:
      "Section 4.1.6 asks the next natural question: what if the network isn't static—what if fiber links keep breaking and recovering over time? Table 4.6B reports our 1,000-state dynamic churn experiment across 100 sequential link cuts on Internet2 and ATT-MPLS. Here, we pre-trained our PyTorch DQN once and let it update placements via a single neural forward pass in just 0.021 to 0.026 milliseconds—without retraining—while GA and K-Means recomputed from scratch each time. Here is the exact break-even answer: AI finally pays back its training cost after 59 to 65 link changes compared to GA, and 146 to 208 changes compared to K-Means. However, notice two catches: Greedy K-Center is still fast at 0.05 milliseconds without any training, and because the basic DQN only looks at node degrees, GA still gives much lower latency after a failure.",
  },
  {
    id: 20,
    chapterTag: 'Chapter 4 (Sec. 4.2, Table 4.7, Fig. 4.6) · Decision Guide',
    title: 'Simple Decision Guide for Network Engineers (N ≤ 50)',
    subtitle: 'Four Quantitative Deployment Prescriptions Conditioned on Topology & Churn',
    simplifiedPreviewImg: '/figures/unizulu_slides_simplified_preview/slide_20_preview.png',
    bullets: [
      {
        heading: 'Rule 1 (Flat Grid) & Rule 2 (Hub-and-Spoke Core)',
        detail: 'Use Spatial K-Means on planar meshes (3–8 ms, best 5.76 ms tail RTT); use Greedy K-Center on scale-free hubs (< 0.21 ms, zero training).',
      },
      {
        heading: 'Rule 3 (Offline Planning) & Rule 4 (High-Churn Live WAN > 60–208 Shifts)',
        detail: 'Use GA for lowest mean latency (2.72 ms RTT); reserve pre-trained DQN (0.02 ms inference) for high-churn regimes.',
      },
    ],
    speakerScript:
      "Section 4.2 turns all our numbers into Figure 4.6 and Table 4.7: a simple four-rule decision guide for network engineers managing topologies up to 50 nodes. Rule 1: if your network is a stable flat geographic mesh, use Spatial K-Means for fast setup and the best worst-case tail delay. Rule 2: if your network is a stable hub-and-spoke core and you need an instant answer, use Greedy K-Center in under a quarter of a millisecond. Rule 3: if you are planning infrastructure offline and want the lowest possible average delay, run our Genetic Algorithm. Rule 4: save Deep Reinforcement Learning for high-churn networks that change topology more than 60 to 208 times without retraining—and even then, check if simple Greedy K-Center already satisfies your delay budget!",
  },
  {
    id: 21,
    chapterTag: 'Chapters 4 & 5 (Sec. 4.3 & 5.1–5.4) · Limitations & Future Work',
    title: 'Limitations, Contributions & Future Master’s Directions',
    subtitle: 'From Fixed-Dimension MLPs (N ≤ 50) to Inductive Graph Neural Networks (GNNs)',
    simplifiedPreviewImg: '/figures/unizulu_slides_simplified_preview/slide_21_preview.png',
    bullets: [
      {
        heading: 'Honest Scope Boundaries (Sec. 4.3)',
        detail: 'Bounded to N ≤ 50 switches, N-1 single-link cuts, and a fixed MLP (N → 64 → 64 → N) that cannot transfer zero-shot across graph sizes.',
      },
      {
        heading: 'Future Direction (Sec. 5.4): Inductive GNNs',
        detail: 'Replace degree-vector MLPs with message-passing Graph Neural Networks to generalize zero-shot across 100–500 nodes.',
      },
    ],
    speakerScript:
      "Wrapping up with Section 4.3 and Chapter 5: it is important to be transparent about our boundaries. All conclusions are strictly bounded to topologies up to 50 switches, single-link outages, and a fixed-size MLP neural architecture that cannot generalize zero-shot to a bigger graph without retraining. Even within those boundaries, our contributions are clear: we showed why separating training time from inference speed changes the verdict completely, proved how topology geometry picks the winning heuristic, and built a reproducible decision framework. For future Master's research in Section 5.4, the next logical step is replacing the fixed MLP with inductive Graph Neural Networks to scale to 100 or 500 switches with live traffic telemetry.",
  },
  {
    id: 22,
    chapterTag: 'References, Appendices A–C & SATNAC 2026 Dissemination',
    title: 'References, Appendices (A–C) & SATNAC 2026 Outputs',
    subtitle: '100% 2021–2026 Peer-Reviewed References, Full 60-Cell Ledger & Conference Paper',
    simplifiedPreviewImg: '/figures/unizulu_slides_simplified_preview/slide_22_preview.png',
    bullets: [
      {
        heading: 'Appendices A–C (pp. 42–48)',
        detail: 'Appendix A: Seed & software manifest. Appendix B: Full 60-cell benchmark ledger. Appendix C: Mininet & Open vSwitch source code.',
      },
      {
        heading: 'Dissemination Deliverables',
        detail: 'IEEE / SATNAC 2026 Conference Paper (SATNAC_RESEARCH_PAPER.pdf) & Official UNIZULU Faculty Research Symposium Poster.',
      },
    ],
    speakerScript:
      "Finally, Slide 22 points to the supporting materials in the back of the signed dissertation: our fully updated 2021-to-2026 peer-reviewed reference list on pages 40 to 41, Appendix A with our exact software and seed manifest, Appendix B containing all 60 cells of raw benchmark numbers in Table B.1, and Appendix C with the Mininet emulation code. Beyond the dissertation itself, we also produced a 7-page IEEE conference paper targeting SATNAC 2026 and an official UNIZULU Research Poster. Thank you very much, Prof. Mudali, Mr. Zwane, and members of the examination panel—I am now ready for your questions.",
  },
];

export const UnizuluSlideDeck: React.FC<UnizuluSlideDeckProps> = ({
  graph,
  results,
  effectiveBudget,
  seed,
}) => {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [viewMode, setViewMode] = useState<
    'simplified_22' | 'technical_15' | 'interactive_wave'
  >('simplified_22');
  const [showOriginalTemplateImage, setShowOriginalTemplateImage] = useState<boolean>(false);

  const activeSlide = OFFICIAL_22_DEFENSE_SLIDES[currentSlide];
  const technicalSlideIdx = Math.min(currentSlide + 1, 15);
  const technicalSlidePath = `/figures/unizulu_slides_preview/slide_${String(
    technicalSlideIdx
  ).padStart(2, '0')}_preview.png`;

  return (
    <div className="space-y-6">
      {/* Deck Control Toolbar */}
      <div className="bg-white border border-slate-200 rounded-lg p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
          <span className="font-bold text-[#0061AF]">
            Synchronized UNIZULU Viva Defense Decks (Commit 5986c45)
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums font-semibold text-slate-900">
            Slide {currentSlide + 1} of {OFFICIAL_22_DEFENSE_SLIDES.length}
          </span>
          <span aria-hidden="true">·</span>
          <span>Candidate: Thabang Nhlokoma Buthelezi (230011908)</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Toggle between 22-Slide Simplified PNGs, 15-Slide Full Technical PNGs, and Interactive Wave */}
          <div className="inline-flex flex-wrap rounded-md border border-slate-300 bg-[#F8FAFC] p-0.5 text-xs">
            <button
              onClick={() => setViewMode('simplified_22')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded font-medium transition-colors ${
                viewMode === 'simplified_22'
                  ? 'bg-[#0061AF] text-white'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              22-Slide Defense Deck
            </button>
            <button
              onClick={() => setViewMode('technical_15')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded font-medium transition-colors ${
                viewMode === 'technical_15'
                  ? 'bg-[#0061AF] text-white'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              15-Slide Technical Deck
            </button>
            <button
              onClick={() => setViewMode('interactive_wave')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded font-medium transition-colors ${
                viewMode === 'interactive_wave'
                  ? 'bg-[#0061AF] text-white'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              Live Wave + Telemetry
            </button>
          </div>

          <button
            onClick={() => setShowOriginalTemplateImage((prev) => !prev)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
              showOriginalTemplateImage
                ? 'bg-[#84383E] text-white border-[#84383E]'
                : 'bg-[#F8FAFC] text-slate-700 border-slate-300 hover:border-[#0061AF]'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            {showOriginalTemplateImage ? 'Hide Attached Design' : 'Attached School Design'}
          </button>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentSlide((s) => Math.max(0, s - 1))}
              disabled={currentSlide === 0}
              className="p-1.5 rounded border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 transition-colors"
              title="Previous Slide"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() =>
                setCurrentSlide((s) =>
                  Math.min(OFFICIAL_22_DEFENSE_SLIDES.length - 1, s + 1)
                )
              }
              disabled={currentSlide === OFFICIAL_22_DEFENSE_SLIDES.length - 1}
              className="p-1.5 rounded border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 transition-colors"
              title="Next Slide"
              aria-label="Next Slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Optional Reference View of the Exact Attached School Design Image */}
      {showOriginalTemplateImage && (
        <div className="bg-white border border-slate-200 rounded-lg p-5">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200 text-xs">
            <span className="font-bold text-[#0061AF]">
              Official Attached UNIZULU School Design Template Reference
            </span>
            <span className="text-slate-500 font-mono">
              /assets/aistudio/WhatsApp_Image_2026-11-08_at_22.09.23_6a50b93d.jpeg
            </span>
          </div>
          <div className="max-w-4xl mx-auto overflow-hidden rounded border border-slate-200">
            <img
              src="/assets/aistudio/WhatsApp_Image_2026-11-08_at_22.09.23_6a50b93d.jpeg"
              alt="Official University of Zululand Proposal Stage Plan for R and D Design"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-contain"
            />
          </div>
        </div>
      )}

      {/* Main 16:9 Presentation Stage */}
      {viewMode === 'simplified_22' || viewMode === 'technical_15' ? (
        <div className="bg-white border border-slate-300 rounded-lg overflow-hidden shadow-md">
          <div className="relative w-full aspect-16/9 bg-slate-900 flex items-center justify-center">
            <img
              src={
                viewMode === 'simplified_22'
                  ? activeSlide.simplifiedPreviewImg
                  : technicalSlidePath
              }
              alt={`UNIZULU Defense Slide ${activeSlide.id}: ${activeSlide.title}`}
              className="w-full h-full object-contain"
            />
          </div>
          <div className="px-4 py-2.5 bg-[#F8FAFC] border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span>
              <strong className="text-slate-900">
                {viewMode === 'simplified_22'
                  ? `Simplified Defense Slide ${activeSlide.id}/22:`
                  : `Technical Defense Slide ${technicalSlideIdx}/15:`}
              </strong>{' '}
              {activeSlide.title}
            </span>
            <span className="font-mono text-[11px] text-slate-500">
              {viewMode === 'simplified_22'
                ? `docs/figures/unizulu_slides_simplified_preview/slide_${String(
                    activeSlide.id
                  ).padStart(2, '0')}_preview.png`
                : `docs/figures/unizulu_slides_preview/slide_${String(
                    technicalSlideIdx
                  ).padStart(2, '0')}_preview.png`}
            </span>
          </div>
        </div>
      ) : (
        <div className="relative w-full aspect-16/9 min-h-[460px] rounded-lg overflow-hidden border border-slate-300 shadow-lg bg-[#00468B] text-white select-none">
          <div className="absolute inset-0 pointer-events-none">
            <UnizuluWaveSvgBackground className="w-full h-full" />
          </div>

          <div className="absolute top-[3.5%] right-[3.8%] z-20 flex flex-col items-center">
            <UnizuluOfficialSeal size="md" />
          </div>

          <div className="relative z-10 h-full flex flex-col justify-between p-6 sm:p-10 lg:p-12">
            <div className="max-w-[72%]">
              <div className="text-xs font-semibold text-[#FFF200] mb-1">
                {activeSlide.chapterTag}
              </div>
              <h2 className="text-xl sm:text-3xl font-bold text-white tracking-tight">
                {activeSlide.title}
              </h2>
              <p className="text-xs sm:text-sm text-blue-100 mt-1">
                {activeSlide.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3.5 my-auto max-w-[78%] py-4">
              {activeSlide.bullets.map((b, idx) => (
                <div
                  key={idx}
                  className="bg-[#002B54]/80 backdrop-blur-xs border border-white/20 rounded-md px-4 py-3"
                >
                  <div className="text-xs sm:text-sm font-bold text-[#FFF200] mb-0.5">
                    {b.heading}
                  </div>
                  <p className="text-xs text-white/95 leading-relaxed font-mono tabular-nums">
                    {b.detail}
                  </p>
                </div>
              ))}

              {/* Live Workbench Telemetry Injection */}
              <div className="bg-[#84383E]/85 border border-white/25 rounded-md px-4 py-2.5">
                <div className="text-xs font-bold text-[#FFF200]">
                  Live Workbench Telemetry ({graph.name} · k={effectiveBudget} · Seed={seed})
                </div>
                <p className="text-xs text-white font-mono tabular-nums mt-0.5">
                  {results
                    .slice(0, 3)
                    .map(
                      (r) =>
                        `${r.algorithmName}: ${r.metrics.averageDistance.toFixed(2)}ms (${(
                          r.metrics.controlPlaneReliability * 100
                        ).toFixed(1)}% N-1, ${r.metrics.runtimeMs.toFixed(2)}ms)`
                    )
                    .join(' · ')}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-white/80 font-mono pt-2">
              <span>UNIZULU Dept. of Computer Science · Honours Defense</span>
              <span>
                Slide {currentSlide + 1} / {OFFICIAL_22_DEFENSE_SLIDES.length}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Verbatim Speaker Script & 22-Slide Navigator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white border border-slate-200 rounded-lg p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-slate-200">
              <span className="text-xs font-bold text-[#84383E]">
                Verbatim Viva Speaker Script (Slide {activeSlide.id} of 22)
              </span>
              <span className="text-[11px] font-mono text-slate-500">
                ~40 sec spoken
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              “{activeSlide.speakerScript}”
            </p>
          </div>
          <div className="pt-3 mt-4 border-t border-slate-100 text-[11px] text-slate-500 font-mono">
            Source: dissertation/Honours_Defense_Simplified_Script_Source.md
          </div>
        </div>

        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-lg p-5">
          <div className="text-xs font-bold text-slate-800 mb-3 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#0061AF]" />
              <span>All 22 Synchronized UNIZULU Defense Slides (Click to Jump)</span>
            </span>
            <span className="text-[11px] font-mono text-slate-500">
              Chapters 1–5 + Appendices A–C
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 max-h-[320px] overflow-y-auto pr-1">
            {OFFICIAL_22_DEFENSE_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setCurrentSlide(idx)}
                className={`p-2 rounded border text-left transition-colors ${
                  currentSlide === idx
                    ? 'bg-[#EBF4FC] border-[#0061AF] text-[#004987]'
                    : 'bg-[#FAFBFD] border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                <div className="text-[10px] font-mono font-semibold text-[#84383E]">
                  Slide {String(s.id).padStart(2, '0')}
                </div>
                <div className="text-[11px] font-bold line-clamp-2 mt-0.5 leading-snug">
                  {s.title}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
