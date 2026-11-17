# Decision-Grade Multi-Objective Benchmarking of AI and Heuristic Controller Placement in Multi-Site Software Defined Networks

By  
Thabang Nhlokoma Buthelezi  
(Student Number: 230011908)

---

A mini-dissertation submitted in partial fulfillment of the requirements for the degree of  
Bachelor of Science Honours in Computer Science  

in the  
Department of Computer Science  
Faculty of Science, Agriculture and Engineering  
University of Zululand  

Supervisor: Prof. Pragasen Mudali  
Co-Supervisor: Mr. Skhumbuzo Zwane  

Year: 2026  

---

## DECLARATION

I, Thabang Nhlokoma Buthelezi (Student Number: 230011908), hereby declare that this mini-dissertation entitled:

> "Decision-Grade Multi-Objective Benchmarking of AI and Heuristic Controller Placement in Multi-Site Software Defined Networks"

is my own original work, conducted under the supervision of Prof. Pragasen Mudali and Mr. Skhumbuzo Zwane in the Department of Computer Science, Faculty of Science, Agriculture and Engineering at the University of Zululand. 

This work has not been submitted previously in part or in its entirety to this or any other university or institution for the award of any degree or diploma. All citations, quotations, experimental code libraries, and secondary sources referenced herein have been duly acknowledged in the text and compiled in the References section.

\
Signature: \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_  
Thabang Nhlokoma Buthelezi  
Date: \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_  

---

## DEDICATION

This mini-dissertation is dedicated to my family, whose patience, sacrifices, and prayers have supported me throughout my studies at the University of Zululand.

---

## ACKNOWLEDGEMENTS

I wish to express my sincere gratitude to my supervisor, Prof. Pragasen Mudali, and co-supervisor, Mr. Skhumbuzo Zwane, for their guidance, technical feedback, and encouragement throughout the design, implementation, and writing of this research project.

I also thank the academic and technical staff of the Department of Computer Science in the Faculty of Science, Agriculture and Engineering at the University of Zululand for providing the laboratory facilities and learning environment that made this work possible. Finally, I thank my family and fellow Honours students for their support throughout the academic year.

---

## LIST OF FIGURES

- Figure 3.1: End-to-End Comparative Research Methodology Workflow.
- Figure 3.2: System Architecture of the Multi-Objective Controller Placement Benchmark and Mininet Emulation Harness.
- Figure 4.1: PyTorch DQN 1,000-Episode Training Reward Convergence Profile on Canonical Internet2 Topology ($N=20, k=3$).
- Figure 4.2: Multi-Seed DQN Convergence and Rolling Reward Distribution Analysis.
- Figure 4.3: Pareto Latency-Cost Trade-Off Frontier on Barabási-Albert Topology ($N=50, k=3$).
- Figure 4.4: Pareto Latency-Cost Trade-Off Frontier on Waxman Spatial Topology ($N=50, k=3$).
- Figure 4.5: Three-Dimensional Multi-Objective Pareto Surface Mapping Propagation Latency, Single-Link Reliability, and Computational Complexity Tax.
- Figure 4.6: Bounded Infrastructure Deployment Decision Flowchart ($N \le 50$).

---

## LIST OF TABLES

- Table 2.1: Literature Synthesis on SDN Controller Placement (2021–2026).
- Table 3.1: Summary of Canonical and Synthetic Network Topology Parameters.
- Table 3.2: Deep Q-Network Hyperparameter Configuration and Reference Compliance.
- Table 3.3: Full Factorial Benchmark Design Matrix ($2 \times 2 \times 3 \times 5 = 60$ Cells).
- Table 4.1: Multi-Seed Stability Audit Results for Deep Q-Network Across 10 Independent Runs.
- Table 4.2: Summary of Factorial Performance Metrics for Barabási-Albert Topologies.
- Table 4.3: Summary of Factorial Performance Metrics for Waxman Spatial Topologies.
- Table 4.4: Multi-Objective Benchmark Comparison on Canonical Topologies at k = 5.
- Table 4.4b: Multi-Factor ANOVA Summary on Switch-to-Controller Propagation Latency (N_obs = 300).
- Table 4.5: Five-Way Emulated Control-Plane RTT Measurements on Canonical Internet2 (N = 20, k = 3).
- Table 4.6: Phase 4 Mininet Overhead Gate Test Timing Breakdown Across 3 Trials.
- Table 4.6B: Dynamic Topology Churn and Break-Even Amortization Results (T_churn = 100 Epochs x 5 Seeds).
- Table 4.7: Scenario-Conditioned Algorithm Selection Decision Rules (Bounded to N <= 50).
- Table B.1: Complete Proposal-Aligned Multi-Objective Benchmark Matrix Across Canonical and Synthetic Topologies.

---

## LIST OF ABBREVIATIONS

- AI: Artificial Intelligence
- ANOVA: Analysis of Variance
- API: Application Programming Interface
- BA: Barabási-Albert (Scale-Free Network Model)
- CPP: Controller Placement Problem
- CPU: Central Processing Unit
- DQN: Deep Q-Network
- DRL: Deep Reinforcement Learning
- GA: Genetic Algorithm
- HSD: Honest Significant Difference (Tukey's test)
- MDP: Markov Decision Process
- MLP: Multi-Layer Perceptron
- MPLS: Multi-Protocol Label Switching
- NOS: Network Operating System
- OVS: Open vSwitch
- RL: Reinforcement Learning
- RTT: Round-Trip Time
- SDN: Software Defined Networking
- TCAM: Ternary Content Addressable Memory
- WAN: Wide Area Network
- WX: Waxman (Spatial Network Model)

---

## ABSTRACT

The Controller Placement Problem (CPP) in Software Defined Networking (SDN) requires selecting *k* switch locations to host control-plane instances so that switch-to-controller propagation latency is minimized while maintaining control-plane reachability under link failures. Recent studies have proposed Deep Reinforcement Learning (DRL) and Deep Q-Networks (DQN) as alternatives to classical facility-location heuristics. However, most comparative evaluations report only propagation latency while omitting training compute time, online forward-pass inference time, and multi-seed convergence stability. As a result, network planners lack clear empirical guidance on when the computational overhead of training a DRL policy is justified over executing classical heuristics.

This mini-dissertation presents a reproducible, multi-objective benchmark of five controller placement methods: Random Baseline, Greedy K-Center, Spatial K-Means Clustering, a Genetic Algorithm (GA), and a PyTorch Deep Q-Network (DQN) / multi-armed reinforcement learning solver. The methods are evaluated across canonical wide-area backbones and synthetic network topologies, separating offline training overhead from online inference latency alongside single-link failure survivability and emulated control-plane responsiveness.

The findings demonstrate that classical heuristics and Genetic Algorithms match or outperform Deep Reinforcement Learning on static topologies without requiring offline policy training. Under single-link failures, well-connected 2-edge-connected backbones maintain full control-plane reachability across all algorithms, whereas sparse networks containing bridge links experience partial disconnection. Network emulation confirms that Genetic Algorithms and Spatial K-Means deliver lower control-plane round-trip times than Greedy K-Center, Reinforcement Learning, and Random placement. Finally, under dynamic topology churn, pre-trained Deep Q-Network inference amortizes its upfront training overhead only after sustained topology changes, while classical heuristics continue to achieve lower post-churn propagation latency.

Keywords: Software Defined Networking, Controller Placement Problem, Deep Reinforcement Learning, Multi-Objective Optimization, Pareto Efficiency, Mininet Emulation.
