// Employment details and accomplishments from the supplied September 11, 2026 resume.
export const experience = [
  {
    "organization": "Accenture Federal Services",
    "title": "GenAI Platform Engineer, Associate Principal",
    "dates": "June 2026 – Present",
    "location": "Arlington, VA",
    "highlights": [
      "Shipped an in-house LLM gateway that consolidates access to models across AWS and Google Cloud behind a single entry point built to FedRAMP requirements, now serving 500K requests a day across all AI tooling traffic and running on Kubernetes as 10 gateway pods, 2 control-plane pods, and a UI pod with routing, authentication, observability, and cost controls.",
      "Lead a pod of 4 engineers delivering the firm’s AI tooling portfolio, setting technical direction, sequencing work, mentoring engineers, and unblocking delivery across the gateway, installer, and enablement workstreams.",
      "Built a load test to measure gateway latency at scale and integrated Claude into GitHub Actions pipelines to analyze the performance-testing metrics and surface capacity signals, giving leadership evidence-based input on infrastructure upgrades such as Kubernetes pod scaling.",
      "Partner with cross-functional teams across engineering, security, and delivery leadership to drive model enablement, onboarding approved models and defining access patterns and guardrails for production use."
    ],
    "more": [
      "Rolled out Claude Cowork in waves from a 100-person pilot to 300, 500, and 5,000 employees across technical and non-technical teams: gathered security requirements, updated the enterprise managed configuration, routed traffic through the custom gateway, and partnered with a cross-functional team to stand up an OpenTelemetry collector endpoint capturing logs to satisfy security and compliance review.",
      "Led delivery of a one-stop CLI installer that installs and configures Claude Code, OpenCode, and Cline with setup guides for each, used by 4,000+ engineers to set up their code-assist tools as the standard onboarding path, now being consolidated around Claude Code and Codex.",
      "Led enablement sessions at every rollout wave, walking users through Claude Code and gateway setup, running live demos, fielding questions, resolving issues on the spot, and feeding user feedback back into the tooling roadmap.",
      "Led research and hands-on evaluation of industry-leading AI tooling and framed build-vs-buy decisions on core platform components, weighing security, cost, lock-in, and engineering effort, and briefed adoption recommendations to leadership.",
      "Authored an internal agent skill implementing Ralph-loop patterns for long-running coding tasks, scoping each iteration to a fresh, verified context to reduce per-task token spend and avoid lossy context compaction."
    ]
  },
  {
    "organization": "Fannie Mae",
    "title": "Data / AI Engineer",
    "dates": "December 2023 – June 2026",
    "location": "Reston, VA",
    "highlights": [
      "Operated and scaled the enterprise AI Gateway (Portkey) alongside a vendor team using Terraform, GitLab CI/CD, Docker, Kubernetes, and Helm, onboarding 30+ enterprise applications across lifecycle stages and triaging client AI integration issues.",
      "Built a Model Context Protocol (MCP) server for the enterprise AI Gateway, enabling GitHub Copilot to answer developer questions about internal AI services and enterprise-specific configurations.",
      "Designed a Generative AI evaluation framework with DeepEval and integrated RBAC controls across multiple business units, providing the evaluation and access-control components of the responsible AI governance program.",
      "Built an observability pipeline integrating AI Gateway logs with AWS CloudWatch and Splunk, producing dashboards that track cost, latency, token usage, and error rates by model."
    ],
    "more": [
      "Partnered closely with InfoSec to evaluate guardrail tools and define the company-standard guardrail applied to AI applications across the enterprise.",
      "Engineered an agentic text-to-SQL system using LangChain, AWS Bedrock, and PostgreSQL that turns natural-language questions into executed SQL with plain-language summaries, letting non-technical stakeholders self-serve data queries.",
      "Partnered with a separate team and housing inspectors to build a human-in-the-loop tool that processes property images and proposes a Property Condition Inspection (PCI) rating for each aspect of a home for inspector validation, iterating prompts against inspector-supplied ratings until output matched inspectors on a 100-property sample, cutting a months-long review process to weeks.",
      "Migrated the tool’s inference to a batch API routed through the enterprise AI Gateway, cutting its monthly AI token cost from $40K to $20K, a 50% reduction and roughly $240K in annualized savings.",
      "Accelerated enterprise AI adoption by producing an internal GitHub Copilot training video series viewed by 8,000+ employees, alongside technical documentation, hands-on workshops, and paired development sessions on responsible AI practices.",
      "Supported the enterprise-wide rollout of ChatGPT Enterprise, contributing to user onboarding and enablement across business units."
    ]
  },
  {
    "organization": "Amazon",
    "title": "Quality Assurance Engineer, Alexa Devices",
    "dates": "August 2021 – May 2023",
    "location": "Arlington, VA",
    "highlights": [
      "Identified and triaged 100+ bugs with detailed reproduction steps, system logs, and severity classifications through systematic regression testing across Alexa firmware, hardware, and software versions.",
      "Improved release quality across multiple Alexa device generations by developing testing workflows that integrated real-world customer usage scenarios and edge cases under production-like conditions.",
      "Accelerated defect resolution by partnering with product and engineering stakeholders across onshore and offshore teams in different time zones, prioritizing bugs by user impact and severity."
    ],
    "more": []
  }
];
