# CrewAI

### An intelligent AI assistant powered by multi-agent orchestration.

CrewAI is an AI-powered assistant designed to handle everything from everyday questions to complex, multi-step tasks. It combines intelligent request routing with a specialized multi-agent system to deliver responses efficiently while avoiding unnecessary agent execution.

Built with LangGraph, Deep Agents, and LiteLLM Proxy, CrewAI brings together agent orchestration, specialized task delegation, centralized LLM management, and persistent conversations in a unified application.

---

## Overview

Not every user request requires a team of AI agents. A simple question should receive a direct answer, while a task involving research, coding, or multiple stages of execution may require a more sophisticated workflow.

CrewAI addresses this through a two-level orchestration architecture:

- **Intelligent Orchestration:** An outer LangGraph workflow analyzes incoming requests and determines the appropriate execution path.
- **Specialized Multi-Agent Execution:** A Deep Agents supervisor coordinates specialized agents when a task requires deeper execution.

This approach makes the system more efficient by choosing the appropriate level of complexity for each request.

## Key Features

### Intelligent Request Routing

An orchestrator powered by structured LLM output analyzes user requests and selects between two execution paths:

- **Direct Response:** Handles general questions, explanations, conversations, and straightforward tasks without invoking the multi-agent system.
- **Deep Agent Workflow:** Delegates tasks requiring research, specialized execution, or more involved reasoning to the multi-agent supervisor.

### Multi-Agent Collaboration

For tasks requiring deeper execution, CrewAI uses a supervisor-based architecture powered by Deep Agents.

The supervisor coordinates specialized agents:

- **Research Agent:** Handles information gathering and web research.
- **Coding Agent:** Focuses on programming tasks and code-related problem solving.
- **Review Agent:** Reviews outputs and helps improve the quality of completed work.

Each agent has a specialized responsibility, while the supervisor coordinates the overall workflow.

### Centralized LLM Infrastructure

CrewAI integrates LiteLLM Proxy as a centralized gateway for model access.

Rather than configuring individual agents to communicate directly with different model providers, the application uses a shared LLM client connected to the proxy.

This provides:

- A unified OpenAI-compatible API interface.
- Centralized model configuration.
- Provider-level fallback support.
- Separation between application logic and model infrastructure.
- Flexibility to integrate additional model providers.

### Model Fallbacks

The LiteLLM gateway is configured with fallback models to provide an alternative when the primary model encounters certain failures.

This adds another layer of resilience to LLM communication.

### Persistent Conversations

CrewAI uses MongoDB with LangGraph checkpointing to maintain conversation state.

Each conversation is associated with a unique thread ID, allowing the application to maintain separate chat histories and resume conversations using their stored state.

### Web Research

The research workflow integrates web search capabilities through Tavily, allowing the research agent to retrieve information from external sources when a task requires current or sourced information.

---

## System Architecture

CrewAI follows a two-level orchestration design.

```mermaid
flowchart TD
    A[User Request] --> B[Frontend]
    B --> C[FastAPI Backend]
    C --> D[LangGraph Orchestrator]

    D --> E{Routing Decision}

    E -->|Direct| F[Direct Response]
    E -->|Deep Agent| G[Deep Agents Supervisor]

    G --> H[Research Agent]
    G --> I[Coding Agent]
    G --> J[Review Agent]

    H --> G
    I --> G
    J --> G

    F --> K[Final Response]
    G --> K

    K --> B

    D <--> L[(MongoDB Checkpointer)]

    F -.-> M[LiteLLM Proxy]
    G -.-> M
    M --> N[LLM Providers]
```

### Request Lifecycle

1. A user submits a request through the application.
2. The FastAPI backend forwards the request to the LangGraph workflow.
3. The orchestrator evaluates the request and selects an execution path.
4. Straightforward requests are handled by the direct-response node.
5. More involved requests are passed to the Deep Agents supervisor.
6. The supervisor delegates work to the appropriate specialized agents.
7. The completed response is returned to the user.
8. LangGraph checkpointing maintains the conversation state in MongoDB.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Python, FastAPI |
| Workflow Orchestration | LangGraph |
| Multi-Agent Framework | Deep Agents |
| LLM Integration | LangChain |
| LLM Gateway | LiteLLM Proxy |
| Database & Persistence | MongoDB, LangGraph MongoDB Checkpointer |
| Web Research | Tavily |
| LLM Providers | Groq, Google Gemini |

## Engineering Approach

CrewAI is built around a few important architectural decisions:

**Separation of Concerns**

The frontend, backend, agent workflows, and LLM gateway have distinct responsibilities. This keeps application logic independent of individual model providers.

**Selective Agent Execution**

The system does not invoke the multi-agent workflow for every request. The orchestrator selects the execution path based on task requirements.

**Specialized Responsibilities**

The supervisor delegates work to agents with distinct roles rather than relying on one general-purpose agent for every task.

**Centralized Model Management**

LiteLLM Proxy provides a common interface for model access, making provider configuration and fallback management independent of individual agent implementations.

**Persistent Workflow State**

MongoDB checkpointing allows conversations to retain their state across requests.

## Technology Highlights

- Graph-based workflow orchestration with LangGraph.
- Structured-output-based routing decisions.
- Supervisor-driven multi-agent delegation.
- Centralized LLM access through an OpenAI-compatible gateway.
- Configurable provider fallbacks.
- Persistent conversation state through MongoDB checkpointing.
- Integration of external web research capabilities.

## Roadmap

CrewAI is continuously evolving, with plans to expand its capabilities and strengthen its agentic infrastructure.

- **MCP Server Integration:** Implement Model Context Protocol (MCP) servers to establish standardized connections between agents and external tools, services, and data sources.
- **Agentic RAG:** Introduce an Agentic Retrieval-Augmented Generation pipeline that enables agents to retrieve relevant information, evaluate retrieved context, and refine retrieval strategies based on the task.
- **Real-Time Streaming:** Stream agent responses and execution updates to improve the user experience.
- **Agent Observability:** Introduce execution tracing, monitoring, and debugging for better visibility into multi-agent workflows.
- **Expanded Agent Ecosystem:** Add more specialized agents and tools to support a wider range of tasks.
- **Improved Reliability:** Enhance error handling, retries, and recovery mechanisms across agent workflows.
- **Production Deployment:** Strengthen infrastructure, security, and deployment practices for production environments.

## Author

**Anukalp Agarwal**

[GitHub](https://github.com/anukalp24)

---

<p align="center">
  Built to explore and engineer practical agentic AI systems.
</p>
