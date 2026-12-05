
import React from "react";
import "./About.css";

const About = () => {
  return (
    <main className="about-page">
      <section className="about-hero">
        <span className="page-eyebrow">ABOUT PHRONESIS</span>

        <h1>
          Beyond AI conversations.
          <span> Into execution.</span>
        </h1>

        <p>
          Phronesis is an agentic AI platform built to turn complex objectives
          into coordinated workflows. It brings together intelligent agents,
          tools, memory, and knowledge to move beyond simple responses and
          toward meaningful execution.
        </p>
      </section>

      <section className="about-story">
        <div className="section-label">
          <span>01</span>
          <span>THE IDEA</span>
        </div>

        <div className="about-story-content">
          <h2>
            Don't just ask AI.
            <br />
            Put it to work.
          </h2>

          <p>
            Traditional AI interactions are built around prompts and
            responses. You ask a question, receive an answer, and decide
            what to do next.
          </p>

          <p>
            Phronesis introduces a different way of working. Give it an
            objective, and its orchestrator can break the task into smaller
            steps, delegate responsibilities to specialized agents,
            coordinate tool usage, and combine their results into a
            meaningful outcome.
          </p>

          <p>
            Instead of relying on a single AI model for every task,
            Phronesis brings multiple capabilities together through a
            coordinated agentic workflow.
          </p>
        </div>
      </section>

      <section className="about-principles">
        <div className="section-label">
          <span>02</span>
          <span>THE CORE PRINCIPLES</span>
        </div>

        <div className="principles-grid">
          <article>
            <span>01</span>
            <h3>Intelligent orchestration</h3>
            <p>
              An orchestrator understands the objective, plans the
              workflow, delegates tasks, and coordinates the agents
              involved in completing it.
            </p>
          </article>

          <article>
            <span>02</span>
            <h3>Specialized agents</h3>
            <p>
              Different agents can focus on different responsibilities,
              bringing specialized capabilities together to solve
              problems more effectively.
            </p>
          </article>

          <article>
            <span>03</span>
            <h3>Knowledge and memory</h3>
            <p>
              With retrieval-augmented generation and contextual memory,
              AI systems can work with relevant information instead of
              relying only on their general knowledge.
            </p>
          </article>

          <article>
            <span>04</span>
            <h3>Tools and execution</h3>
            <p>
              Agents can interact with connected tools and services
              to perform operations, retrieve information, and
              move workflows forward.
            </p>
          </article>

          <article>
            <span>05</span>
            <h3>Coordinated workflows</h3>
            <p>
              Complex objectives can be divided into manageable steps,
              with agents collaborating and passing results throughout
              the workflow.
            </p>
          </article>

          <article>
            <span>06</span>
            <h3>Beyond a single model</h3>
            <p>
              Multiple models and capabilities can be coordinated
              through a unified system, making workflows more flexible
              and adaptable.
            </p>
          </article>
        </div>
      </section>

      <section className="about-closing">
        <p>THE NEXT STEP IN AI</p>

        <h2>
          Think beyond prompts.
          <br />
          Build with agents.
        </h2>

        <span>
          One objective. Multiple agents. A coordinated system.
        </span>
      </section>
    </main>
  );
};

export default About;
