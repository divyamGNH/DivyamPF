function ExperienceCard({
  status,
  statusColor,
  role,
  company,
  duration,
  details,
  stack,
  linkedinLink,
}) {
  return (
    <div
      className="
        block
        border border-[#2A2A2A]
        p-6 sm:p-8
        transition-colors duration-300
        hover:border-[#3A3A3A]
        hover:bg-[#121212]
      "
    >
      {/* STATUS */}
      <div className="flex items-center gap-4 mb-6">
        <span className={`w-2 h-2 rounded-full ${statusColor}`} />
        <p className="text-xs tracking-widest">{status}</p>
      </div>

      {/* TITLE ROW */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <p className="text-sm opacity-60 mb-1">{company}</p>
          <h2 className="font-mono text-[20px] sm:text-[22px]">{role}</h2>
          <p className="text-xs opacity-50 mt-1">{duration}</p>
        </div>

        {/* LINKEDIN ICON */}
        <a
          href={linkedinLink}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="opacity-60 hover:opacity-100 transition"
          aria-label="Company LinkedIn"
        >
          <img
            src="./linkedinIcon.svg"
            alt="LinkedIn"
            className="w-8 h-8 sm:w-10 sm:h-10"
          />
        </a>
      </div>

      {/* DETAILS */}
      <ul className="space-y-2 text-sm opacity-80 mb-6 max-w-3xl pl-8 sm:pl-0">
        {details.map((item, i) => (
          <li key={i} className="flex items-start gap-3">
            <span aria-hidden="true">—</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {/* STACK */}
      <p className="text-xs tracking-wide opacity-50">{stack}</p>
    </div>
  );
}

const ExperienceLanding = () => {
  return (
    <div className="min-h-[100svh] bg-[#0E0E0E] text-[#C7B99B] font-[Questrial] px-6 sm:px-12 md:px-24 pt-24 pb-32">
      
      {/* HEADER */}
      <div className="mb-24">
        <p className="text-xs tracking-widest opacity-60 mb-4">
          PROFESSIONAL TIMELINE
        </p>

        <h1 className="font-extrabold text-[38px] sm:text-[52px] leading-tight">
          Experience
        </h1>

        <p className="text-sm opacity-60 mt-4 max-w-xl">
          A timeline of my professional and technical experience.
        </p>
      </div>

      {/* EXPERIENCE LIST */}
      <div className="space-y-16 max-w-4xl">

        <ExperienceCard
          status="CURRENT"
          statusColor="bg-green-500"
          role="Software Development Engineer Intern"
          company="Confrnce"
          duration="May 2026 – Present"
          details={[
            "Built a Selective Forwarding Unit (SFU) in Go using Pion WebRTC with dual PeerConnections and independent SDP/ICE negotiation for publisher ingestion and subscriber distribution, preventing blocking renegotiations.",
            "Decoupled the SFU into an independently deployable, horizontally scalable microservice using gRPC for control-plane communication with the Iris backend, scheduling rooms based on active room count and node CPU utilization.",
            "Prevented unauthenticated node attachment to the media cluster using mTLS and per-node X.509 certificate validation.",
            "Developed a Next.js video calling client for SDK validation, implementing adaptive network optimization and seamless switching between SFU and mesh P2P topologies.",
            "Implemented S3-compatible session recording and playback; collaborated on RTSP camera recording and on-demand live streaming through the existing SFU.",
          ]}
          stack="Go · Pion · WebRTC · React · TypeScript · gRPC · S3 · Next.js"
          linkedinLink="https://www.linkedin.com/company/confrnce"
        />

        <ExperienceCard
          status="COMPLETED"
          statusColor="bg-[#C7B99B]"
          role="Software Development Engineer Intern"
          company="Merchantly"
          duration="January 2026 – April 2026"
          details={[
            "Integrated Meta OAuth across Instagram and WhatsApp with RBAC, ownership validation, and secure multi-tenant account onboarding.",
            "Engineered an asynchronous AWS SQS pipeline importing 10 Instagram assets per batch, with idempotency, ownership validation, three-attempt retries, and item-level failure tracking.",
            "Secured OAuth credentials using AES-256-GCM encryption and versioned key rotation through AWS Secrets Manager.",
            "Automated four notification workflows—orders, payments, shipping, and support—using WhatsApp Cloud API templates, with verified webhooks, delivery tracking, rate limiting, retries, DLQ handling, and usage metering.",
          ]}
          stack="Go · Gin · Next.js · AWS SQS · DynamoDB · Meta APIs"
          linkedinLink="https://www.linkedin.com/company/135306830/"
        />

      </div>
    </div>
  );
};

export default ExperienceLanding;