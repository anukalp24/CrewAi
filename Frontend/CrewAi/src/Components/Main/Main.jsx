
import React from "react";
import "./Main.css";
import { useNavigate } from "react-router-dom";

const Main = () => {
  const navigate = useNavigate();

  return (
    <main className="main">

      {/* =========================
          HERO
      ========================= */}

      <section className="hero">

        <h1>
          Don't just imagine what's possible.
          <br />
          <span>Put intelligence to work.</span>
        </h1>

        <p className="hero-text">
          Turn ambitious ideas into coordinated action. Phronesis brings
          intelligent agents, contextual knowledge, and connected tools
          together to help you tackle complex objectives and move from
          thinking about the work to actually getting it done.
        </p>

        <div className="hero-buttons">

          <button
            onClick={() => navigate("/auth")}
            className="primary-button"
          >
            Get started
            <span>→</span>
          </button>

          <a href="#how-it-works" className="secondary-button">
            See what's possible
          </a>

        </div>

      </section>


      {/* =========================
          HOW PHRONESIS WORKS
      ========================= */}

      <section id="how-it-works" className="workflow-section">

        <div className="section-heading">

          <span>ONE OBJECTIVE. A CONNECTED SYSTEM.</span>

          <h2>
            Give it a goal.
            <br />
            <span>Let the work take shape.</span>
          </h2>

          <p>
            Move beyond one prompt at a time. Phronesis brings together
            different capabilities to approach complex tasks as a
            coordinated process.
          </p>

        </div>


        <div className="workflow">

          {/* ORCHESTRATOR */}

          <div className="orchestrator">

            <div className="workflow-icon">
              ✦
            </div>

            <div className="workflow-content">

              <span>THE CENTRAL INTELLIGENCE</span>

              <h3>
                One objective. A coordinated workflow.
              </h3>

              <p>
                Start with what you want to accomplish. The orchestrator
                interprets the objective, structures the work, delegates
                responsibilities, and coordinates the capabilities
                required to bring everything together.
              </p>

            </div>

          </div>


          {/* CONNECTION */}

          <div className="workflow-connector">

            <span className="connector-line"></span>
            <span className="connector-node node-one"></span>
            <span className="connector-node node-two"></span>
            <span className="connector-node node-three"></span>

          </div>


          {/* SPECIALIZED AGENTS */}

          <div className="agents">

            {/* RESEARCH */}

            <article className="agent">

              <div className="agent-top">

                <div className="agent-icon research-icon">
                  R
                </div>

                <span>01</span>

              </div>

              <span className="agent-label">
                RESEARCH & DISCOVERY
              </span>

              <h3>
                Research Agent
              </h3>

              <p>
                Explore information across documents and connected
                sources. Retrieve relevant context, investigate
                questions, and turn scattered information into
                useful findings.
              </p>

            </article>


            {/* ENGINEERING */}

            <article className="agent">

              <div className="agent-top">

                <div className="agent-icon coding-icon">
                  &lt;/&gt;
                </div>

                <span>02</span>

              </div>

              <span className="agent-label">
                DEVELOPMENT & ENGINEERING
              </span>

              <h3>
                Engineering Agent
              </h3>

              <p>
                Work with repositories, files, and technical resources
                to understand problems, explore solutions, and assist
                with engineering tasks.
              </p>

            </article>


            {/* REVIEW */}

            <article className="agent">

              <div className="agent-top">

                <div className="agent-icon review-icon">
                  ✓
                </div>

                <span>03</span>

              </div>

              <span className="agent-label">
                ANALYSIS & REVIEW
              </span>

              <h3>
                Review Agent
              </h3>

              <p>
                Examine results, identify inconsistencies, evaluate
                the quality of generated work, and provide another
                layer of reasoning before the outcome is presented.
              </p>

            </article>

          </div>


          {/* FINAL RESULT */}

          <div className="final-result">

            <span>✓</span>

            One objective. Multiple capabilities. Unified results.

          </div>

        </div>

      </section>


      {/* =========================
          CAPABILITIES
      ========================= */}

      <section className="capabilities-section">

        <div className="section-heading">

          <span>YOUR WORKSPACE, YOUR ECOSYSTEM</span>

          <h2>
            Everything your agents need.
            <br />
            <span>Everything in one place.</span>
          </h2>

          <p>
            Bring your own context and extend what your agents can do.
            Phronesis connects intelligence with the resources
            your work depends on.
          </p>

        </div>


        <div className="capabilities-list">

          {/* KNOWLEDGE */}

          <article className="capability-card">

            <span>01</span>

            <h3>
              Your knowledge becomes context
            </h3>

            <p>
              Bring your documents, files, and project information
              into Phronesis. With retrieval-augmented generation,
              agents can retrieve relevant knowledge and work with
              information specific to your objectives.
            </p>

          </article>


          {/* MCP */}

          <article className="capability-card">

            <span>02</span>

            <h3>
              Your tools become capabilities
            </h3>

            <p>
              Extend what your agents can do through MCP integrations.
              Connect external tools and services, access useful
              resources, and move beyond the limitations of
              standalone AI conversations.
            </p>

          </article>

        </div>

      </section>


      {/* =========================
          FINAL CTA
      ========================= */}

      <section className="main-cta">

        <span>
          THE WAY FORWARD STARTS HERE
        </span>

        <h2>
          Stop limiting AI to conversations.
          <br />
          <span>Start building with intelligence.</span>
        </h2>

        <button
          onClick={() => navigate("/chat")}
          className="primary-button"
        >
          Explore Phronesis
          <span>→</span>
        </button>

      </section>

    </main>
  );
};

export default Main;
