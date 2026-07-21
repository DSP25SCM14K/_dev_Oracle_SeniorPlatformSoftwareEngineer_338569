"use client";

import { useEffect, useState } from "react";

const roles = ["Generate.", "Validate.", "Ship.", "Evolve."];

const experience = [
  {
    company: "Sprouts AI",
    role: "Software Engineer — Platform & SDK",
    meta: "Chicago · Mar 2025 — Present",
    bullets: [
      "Designed, implemented, and maintained features for multi-language SDKs (Python, TypeScript, Go) and RESTful API client libraries, improving consistency, testability, and usability for 1K+ daily developers as measured by a 35% drop in integration defects.",
      "Automated SDK generation, API upgrades, and quality assurance pipelines from OpenAPI specifications, cutting new API onboarding time 50% by building code generation tooling integrated with CI/CD and Pytest coverage gates.",
      "Contributed CLI enhancements, developer tooling, and documentation for authentication and configuration, reducing enterprise customer integration friction and support tickets by 40%.",
      "Collaborated with service teams to onboard new APIs and drive SDK/CLI adoption, sustaining 100% backward compatibility through design reviews and sprint planning.",
      "Enforced security, compliance, and open-source best practices across SDKs and CLIs on OCI, managing secrets via OCI Vault and least-privilege IAM policies, shipping releases with zero critical vulnerabilities.",
    ],
  },
  {
    company: "Resilience Inc",
    role: "Software Engineer — Backend & Platform",
    meta: "Chicago · Aug 2023 — Mar 2025",
    bullets: [
      "Architected Java and C#/ASP.NET Core microservices exposing RESTful APIs with SDK-compatible client libraries, reducing API latency 30% for 10K+ developers by redesigning API client patterns, caching, and async/await flows.",
      "Built developer tooling and automation for client library packaging, API generation, and CI/CD (GitHub Actions), enabling weekly SDK and CLI releases (3x release frequency) with full test coverage.",
      "Standardized request/response contracts and error-handling frameworks across services, ensuring consistency for downstream SDK and CLI consumers and cutting integration bugs 45%.",
      "Provided technical leadership through code reviews, design reviews, and sprint planning, driving adoption of secure, developer-friendly APIs and SDK best practices across engineering teams.",
      "Deployed containerized API services on OCI Kubernetes (OKE) with VCN subnets, security lists, load balancers, and automated quality assurance pipelines, monitoring, and alerting, maintaining 99.95% availability.",
    ],
  },
  {
    company: "Tata Steel",
    role: "Software Engineer — Java & API Platform",
    meta: "Apr 2018 — Aug 2023",
    bullets: [
      "Designed, developed, troubleshot, and debugged enterprise Java software programs, microservices, and RESTful APIs with reusable client libraries, improving response times 40% at 99.99% uptime.",
      "Specified, designed, and implemented modest changes to existing software architecture to meet changing business needs, providing technical leadership to junior software developers via reviews and documentation.",
      "Built automated CI/CD pipelines, code generation tools, and integration test frameworks for API and library releases, cutting manual release effort 60% while enforcing security and compliance standards.",
      "Collaborated with service teams to onboard new APIs and standardize client patterns across Java and Python codebases, delivering consistent, secure, and testable libraries for internal consumers.",
    ],
  },
];

const projects = [
  ["MCP", "Multi-language SDK and protocol tooling", "Python · TypeScript · Go", "https://github.com/devthedevil/MCP"],
  ["Experimental Operating System", "A ground-up operating systems laboratory", "Kernel · Memory · Filesystems", "https://github.com/devthedevil/EXPOS"],
  ["Character Device Driver", "Linux kernel character-device implementation", "C · Kernel interfaces", "https://github.com/devthedevil/Character-Device-Driver"],
  ["LangChain — Chat with Search", "Tool-using conversational search agent", "LangChain · Python", "https://github.com/devthedevil/LangChain-Chat-with-Search"],
  ["16-Bit RISC Processor", "Processor design from instruction set to hardware", "Digital logic · Architecture", "https://github.com/devthedevil/Hardware-lab"],
  ["Real-time Stock Market Pipeline", "Streaming ingestion and market analytics", "Kafka · Spark · Cloud", "https://github.com/devthedevil/Realtime-Stock-Market-Analysis"],
  ["CME MDP 3.0 Feed Handler", "Low-latency multicast market-data decoder", "C · UDP · Multicast", "https://github.com/devthedevil/CME-Multicast-Market-Data-Feed-Handler-C-"],
  ["TradeSentinel", "Intelligence workspace for market decisions", "Full stack · AI", "https://github.com/devthedevil/tradesentinel", "https://tradesentinel.vercel.app/"],
  ["AskMyStore", "LangGraph orchestration for commerce intelligence", "LangGraph · Agents", "https://github.com/devthedevil/AskMyStore", "https://ask-my-store.vercel.app/"],
  ["Pitch Perfect", "Audio recording and transformation for iOS", "Swift · AVFoundation", "https://github.com/devthedevil/Pitch_Perfect"],
  ["Strangers", "A responsive React social experience", "React · JavaScript", "https://github.com/devthedevil/Strangers", "https://strangers-react.vercel.app/"],
  ["Hire Loop", "A focused hiring workflow platform", "Full stack · Product", "https://github.com/devthedevil/hireloop"],
  ["AgentFlow", "Composable agent orchestration with OpenAI tooling", "Agents · Python", "https://github.com/devthedevil/openAI-Agent-SDK"],
  ["Tic Tac Toe", "Native Android game with deterministic state", "Android · Java", "https://github.com/devthedevil/TicTacToe-Game"],
  ["Voting App — Kubernetes", "Containerized distributed voting system", "Kubernetes · Docker", "https://github.com/devthedevil/Kubernetes-K8"],
  ["oxide-hv", "A compact hypervisor exploration in Rust", "Rust · Virtualization", "https://github.com/devthedevil/oxide-hv", "https://oxide-hv.vercel.app/"],
];

const Arrow = () => <span aria-hidden="true">↗</span>;

export default function Home() {
  const [word, setWord] = useState(0);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const id = window.setInterval(() => setWord((v) => (v + 1) % roles.length), 1800);
    return () => window.clearInterval(id);
  }, []);

  return (
    <main>
      <nav className="nav shell" aria-label="Primary navigation">
        <a className="monogram" href="#top" aria-label="Dev Kumar home">DK<span>.</span></a>
        <button className="menu" onClick={() => setMenu(!menu)} aria-label="Toggle navigation">{menu ? "Close" : "Menu"}</button>
        <div className={menu ? "navlinks open" : "navlinks"}>
          <a href="#method">Method</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Senior Platform Software Engineer</p>
          <h1>One API.<br /><em>Every developer.</em></h1>
          <p className="lede">I build the layer between cloud services and the people who use them—multi-language SDKs, reliable CLIs, and automation that turns complex APIs into clear developer experiences.</p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">Explore selected work <Arrow /></a>
            <a className="button quiet" href="mailto:devkumar.dklv@gmail.com">Start a conversation</a>
          </div>
          <div className="availability"><span className="pulse" /> Chicago, IL · Building developer platforms</div>
        </div>
        <div className="hero-visual">
          <img src="sdk-platform.png" alt="A multi-language SDK generation system connecting an API contract to cloud infrastructure" />
          <div className="live-card"><small>Current operating loop</small><strong key={word}>{roles[word]}</strong><span>Contract → confidence → release</span></div>
        </div>
      </section>

      <section className="metrics shell" aria-label="Career impact">
        <div><strong>50%</strong><span>faster API onboarding</span></div>
        <div><strong>3×</strong><span>release frequency</span></div>
        <div><strong>100%</strong><span>backward compatibility</span></div>
        <div><strong>0</strong><span>critical release vulnerabilities</span></div>
      </section>

      <section className="section shell" id="method">
        <div className="section-head"><p className="eyebrow">Platform craft</p><h2>Complexity belongs<br /><em>behind the interface.</em></h2><p>I keep returning to the seams where service teams and developers meet. That is where a thoughtful contract, a predictable client, and one excellent error message can change the entire experience.</p></div>
        <div className="pipeline" aria-label="SDK delivery pipeline">
          {["Contract", "Generate", "Validate", "Package", "Document", "Release"].map((step, i) => <div className="stage" key={step}><span>0{i + 1}</span><strong>{step}</strong><small>{["OpenAPI as source of truth", "Idiomatic clients in every language", "Compatibility, tests, security", "Versioned artifacts", "Examples that unblock", "Observable and repeatable"][i]}</small></div>)}
          <div className="flowline" />
        </div>
        <div className="principles">
          <article><span>01</span><h3>Language-native, not translated</h3><p>Developers should feel at home in Java, Python, Go, TypeScript, or .NET. The contract stays consistent; the experience respects each ecosystem.</p></article>
          <article><span>02</span><h3>Automation with judgment</h3><p>Code generation handles repetition. Design reviews, compatibility policy, and quality gates protect the decisions that automation cannot make.</p></article>
          <article><span>03</span><h3>Operations are part of the API</h3><p>Authentication, retries, observability, packaging, and documentation are product surfaces—not afterthoughts.</p></article>
        </div>
      </section>

      <section className="section experience" id="experience">
        <div className="shell"><div className="section-head compact"><p className="eyebrow">Experience</p><h2>Systems delivered.<br /><em>Teams elevated.</em></h2></div>
          <div className="timeline">{experience.map((job, i) => <article className="job" key={job.company}><div className="job-marker"><span>0{i + 1}</span></div><header><div><h3>{job.company}</h3><p>{job.role}</p></div><time>{job.meta}</time></header><ul>{job.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul></article>)}</div>
        </div>
      </section>

      <section className="section shell" id="projects">
        <div className="section-head project-head"><div><p className="eyebrow">Selected engineering</p><h2>Proof in the<br /><em>repository.</em></h2></div><p>From kernels and market-data feeds to agent orchestration and production web products—each project is a working exploration of a system boundary.</p></div>
        <div className="project-grid">{projects.map((p, i) => <article className="project" key={p[0]}><div className="project-top"><span>{String(i + 1).padStart(2, "0")}</span><small>{p[2]}</small></div><h3>{p[0]}</h3><p>{p[1]}</p><div className="project-links"><a href={p[3]} target="_blank" rel="noreferrer">SourceCode <Arrow /></a>{p[4] && <a href={p[4]} target="_blank" rel="noreferrer">Technical Demo <Arrow /></a>}</div></article>)}</div>
      </section>

      <section className="section shell signal">
        <div><p className="eyebrow">Open work</p><h2>Learn in public.<br /><em>Leave the system better.</em></h2></div>
        <div className="signal-grid"><article><span>Research</span><h3>Comparative Study of Movie Recommendation Systems</h3><p>Published through IEEE; an empirical comparison of recommendation approaches and their tradeoffs.</p><div><a href="https://ieeexplore.ieee.org/document/10094480" target="_blank" rel="noreferrer">Read paper <Arrow /></a><a href="https://github.com/devthedevil/Comparative-Study-of-Movie-Recommendation-System/blob/main/Netflix_Movie.ipynb" target="_blank" rel="noreferrer">SourceCode <Arrow /></a></div></article><article><span>Open source</span><h3>Contribution is a design exercise</h3><p>Merged contributions across React component libraries, QuantEcon lectures, Tracer Cloud, kana-dojo, and data-grid projects—working within real maintainers’ constraints.</p><a href="https://github.com/devthedevil" target="_blank" rel="noreferrer">View GitHub <Arrow /></a></article><article><span>Continuous learning</span><h3>Algorithms, cloud, and deliberate practice</h3><p>Structured problem-solving on LeetCode and verified professional learning complement production engineering.</p><div><a href="https://leetcode.com/u/dev_kumar_dklv/" target="_blank" rel="noreferrer">LeetCode <Arrow /></a><a href="https://drive.google.com/file/d/1rayr6Cht6quyLUJOXWOAcBi_rxQp2Ol0/view" target="_blank" rel="noreferrer">Certificate <Arrow /></a></div></article></div>
      </section>

      <section className="contact shell" id="contact"><p className="eyebrow">Let’s build the interface developers trust</p><h2>Make complexity<br /><em>feel inevitable.</em></h2><p>Platform engineering, SDK architecture, developer tooling, and cloud-native systems.</p><div className="contact-links"><a href="mailto:devkumar.dklv@gmail.com">devkumar.dklv@gmail.com <Arrow /></a><a href="tel:+13125328223">+1 312 532 8223</a><a href="https://github.com/devthedevil" target="_blank" rel="noreferrer">GitHub <Arrow /></a></div></section>
    </main>
  );
}
