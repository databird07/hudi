import React from "react";
import Layout from "@theme/Layout";
import Head from "@docusaurus/Head";

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is Apache Hudi?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Apache Hudi is the open-source agentic data lakehouse. It turns files in cloud object storage into tables with ACID commits, upserts and deletes, record-level indexes, incremental reads, and background table services. The same tables store embeddings, images, and JSON, and an agent gateway lets AI agents query them over MCP.",
      },
    },
    {
      "@type": "Question",
      name: "What is an agentic data lakehouse?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A lakehouse that AI agents can query directly. In Hudi, the agent gateway exposes tables to any MCP client. Every query a model writes is checked to be a single read-only SELECT, gets a row cap, and is logged. Agent skills such as hudi-architect help engineers design the tables.",
      },
    },
    {
      "@type": "Question",
      name: "Can I run vector search on my data lake with Hudi?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Store embeddings in a VECTOR(n) column and call hudi_vector_search() from Spark SQL to get the k nearest rows by cosine, dot-product, or Euclidean distance. The vectors stay in the same table as the rest of the record, so there is no second copy to keep in sync.",
      },
    },
    {
      "@type": "Question",
      name: "Does Hudi handle unstructured data like documents, images, and audio?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. BLOB columns hold images, PDFs, audio, and video, inline or as references to objects in storage. VARIANT holds semi-structured JSON. Hudi Streamer can ingest new files from object storage as rows and compute embeddings on write through any OpenAI-compatible endpoint.",
      },
    },
    {
      "@type": "Question",
      name: "Is the whole Hudi stack open source, and can I run it myself?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Storage, indexes, connectors, and the agent gateway are all Apache-licensed. The hudi-lakehouse Helm charts deploy Trino with the Hudi connector and the agent gateway on any Kubernetes cluster in your own account.",
      },
    },
  ],
};
import Landing from "@site/src/components/Landing";

export default function Home() {
  return (
    <Layout
      title="Apache Hudi™ | The Open-Source Agentic Data Lakehouse"
      shouldShowOnlyTitle={true}
      description="Apache Hudi is the open-source agentic data lakehouse: upserts, deletes, indexes, and incremental reads on open files in object storage, plus VECTOR, BLOB, and VARIANT columns, vector search in SQL, an MCP agent gateway, and Helm charts for Kubernetes."
    >
      <Head>
        <title>Apache Hudi™ | The Open-Source Agentic Data Lakehouse</title>
        <meta property="og:title" content="Apache Hudi™ | The Open-Source Agentic Data Lakehouse" />
        <script type="application/ld+json">{JSON.stringify(FAQ_LD)}</script>
      </Head>
      <main>
        <Landing />
      </main>
    </Layout>
  );
}
