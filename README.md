# Decisiones Celulares (Cell Decisions)

**Decisiones Celulares** is an interactive, educational simulation designed to explore the biological tension between unicellular survival and multicellular cooperation. The game illustrates how behaviors that are adaptive for independent cells can become pathological (cancerous) when performed within a multicellular organism.

## 🧬 The Core Premise

Every decision we make as an organism is, at its root, a decision made by trillions of cells. However, cells carry an evolutionary "legacy" of billions of years as independent, unicellular actors. 

In this simulation, you face a series of biological challenges. Every choice you make is applied simultaneously to two different worlds:
1.  **Unicellular World**: An environment where the cell is an independent competitor. Success is measured by immediate reproductive survival.
2.  **Multicellular World**: A social collective (an organism). Success is measured by cooperation and the prevention of unregulated growth.

## 🕹️ Gameplay Mechanics

### Split-View Simulation
The screen is divided into two panels:
*   **Left (Unicellular)**: Shows a population of independent emerald green cells. Their goal is to persist and expand.
*   **Right (Multicellular)**: Shows a structured tissue of purple cells. Their goal is to maintain homeostasis and function as a unit.

### Real-time Metric Feedback
*   **Survival**: The ability of the lineage or the organism to endure.
*   **Cooperation**: For multicellular systems, this represents alignment with tissue signals. For unicellular systems, it's often a liability.
*   **Cancer Risk**: Exclusive to the multicellular context. It tracks how close the tissue is to losing control over its constituent cells.

### Dynamic Visualizations
The population animations respond directly to your performance:
*   **Cell Stress**: When survival drops below 20%, cells flash yellow/amber and tremble, indicating metabolic or environmental distress.
*   **Apoptosis & Mortality**: When survival is low, individual cells "explode" (scale up and fade out) or appear smaller and static (dead).
*   **Cancerous Transformation**: High cancer risk (>70%) triggers significant visual shifts. Cancerous cells turn a deep, "angry" red, lose their circular symmetry, and pulse aggressively with irregular rhythms.

## 🧪 Biological Concepts Explored

The challenges are based on real cellular checkpoints and survival strategies:

*   **Apoptosis**: Programmed cell death. Crucial for multicellular health (removing damaged cells) but fatal for a unicellular actor.
*   **Contact Inhibition**: The ability of cells to stop dividing when they touch neighbors (Quiescence). Ignoring this is a hallmark of cancer.
*   **Anoikis Resistance**: The requirement for "anchorage" to a surface. Cancer cells often develop the ability to survive while floating, a precursor to **Metastasis**.
*   **Genomic Instability**: Choosing to divide despite DNA damage secures a unicellular legacy but introduces mutations that drive cancer.
*   **Hallmarks of Cancer**: The game references the seminal work by Hanahan and Weinberg, exploring traits like insensitivity to anti-growth signals and evading death signals.

## 🛠️ Technical Implementation

*   **Framework**: [React 18+](https://react.dev/) via Vite.
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/) for a clean, modern, "medical-tech" aesthetic.
*   **Animations**: [Framer Motion (motion/react)](https://motion.dev/) for high-performance SVG and DOM animations representing cell behavior.
*   **Icons**: [Lucide-React](https://lucide.dev/) for intuitive UI symbology.
*   **I18n**: Full bilingual support (English/Spanish) with Spanish as the default entry point.

## 📚 Further Exploration

The simulation provides direct links to Wikipedia for deeper dives into:
*   Carcinogenesis
*   Biological Cooperation
*   Metastasis
*   The Hallmarks of Cancer

## 🎮 Challenges & Decision Matrix

Each challenge represents a critical biological crossroads where unicellular and multicellular interests diverge.

| Challenge | Intensity | Choices | Ecological/Biological Context |
| :--- | :--- | :--- | :--- |
| **Nutrients Abundant** | Low | Divide vs. Wait | **Uni**: Rapid growth secures resources. <br> **Multi**: Regulated growth prevents tumors. |
| **DNA Damage** | High | Keep Dividing vs. Self-Destruct | **Uni**: Transferring mutations is better than dying. <br> **Multi**: Apoptosis protects the organism from cancer. |
| **Space is Crowded** | Medium | Push vs. Stop Dividing | **Uni**: Competing for space is vital. <br> **Multi**: Contact inhibition maintains organ structure. |
| **Losing Attachment** | Medium | Divide Anyway vs. Reattach | **Uni**: Survival is independent of anchorage. <br> **Multi**: "Anoikis resistance" is a precursor to metastasis. |
| **Stress Signals** | Low | Survival Mode vs. Coordinated Repair | **Uni**: Internal hardening for resilience. <br> **Multi**: Cooperation with the immune system is vital. |
| **Death Signal** | High | Block Signal vs. Accept Death | **Uni**: Self-preservation is the only rule. <br> **Multi**: Instructed suicide is the ultimate cooperative test. |
| **Resource Famine** | Low | Hoard vs. Reduce Activity | **Uni**: Selfishness handles scarcity. <br> **Multi**: Metabolic restraint preserves the whole organism. |
| **Inhibitory Signals** | Medium | Ignore vs. Obey | **Uni**: Rivals' signals should be bypassed. <br> **Multi**: Anti-growth signals are fundamental controls. |

---

*This project was built to illustrate that cancer is not merely a "disease" in the traditional sense, but an evolutionary breakdown of the cooperative contract required for multicellularity.*
