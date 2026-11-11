import { originalSlackUrl } from "@site/constants";
import KafkaIcon from "@site/src/components/Integrations/Icons/kafka-sq.png";
import PulsarIcon from "@site/src/components/Integrations/Icons/pulsar.png";
import PostgresIcon from "@site/src/components/Integrations/Icons/postgres-sq.png";
import MySqlIcon from "@site/src/components/Integrations/Icons/mysql-sq.png";
import ParquetIcon from "@site/src/components/Integrations/Icons/parquet-sq.png";
import AvroIcon from "@site/src/components/Integrations/Icons/avro-sq.png";
import OrcIcon from "@site/src/components/Integrations/Icons/orc-sq.png";
import HadoopIcon from "@site/src/components/Integrations/Icons/hadoop-sq.png";
import S3Icon from "@site/src/components/Integrations/Icons/s3-sq.png";
import DebeziumIcon from "@site/src/components/Integrations/Icons/debezium-sq.png";
import FlinkIcon from "@site/src/components/Integrations/Icons/flink-sq.png";
import HiveIcon from "@site/src/components/Integrations/Icons/hive-sq.png";
import HudiIcon from "@site/src/components/Integrations/Icons/hudi-sq.png";
import GlueIcon from "@site/src/components/Integrations/Icons/glue-sq.png";
import BigQueryIcon from "@site/src/components/Integrations/Icons/bigquery-sq.png";
import DatabricksIcon from "@site/src/components/Integrations/Icons/databricks-sq.png";
import DatahubIcon from "@site/src/components/Integrations/Icons/datahub-sq.png";
import XTableIcon from "@site/src/components/Integrations/Icons/xtable.png";
import SparkIcon from "@site/src/components/Integrations/Icons/spark-sq.png";
import TrinoIcon from "@site/src/components/Integrations/Icons/trino-sq.png";
import PrestoIcon from "@site/src/components/Integrations/Icons/presto.png";
import AthenaIcon from "@site/src/components/Integrations/Icons/athena-sq.png";
import StarRocksIcon from "@site/src/components/Integrations/Icons/starrocks-sq.png";
import DorisIcon from "@site/src/components/Integrations/Icons/doris-sq.png";
import RayIcon from "@site/src/components/Integrations/Icons/ray-sq.png";
import DaftIcon from "@site/src/components/Integrations/Icons/daft-sq.png";
import RedshiftIcon from "@site/src/components/Integrations/Icons/redshift-sq.png";
import ClickHouseIcon from "@site/src/components/Integrations/Icons/clickhouse-sq.png";

export const LAYERS = [
  {
    id: "lakehouse-foundation",
    tone: "foundation",
    name: "The lakehouse foundation",
    hero: "Upserts, deletes, ACID commits, indexes, and incremental reads on Parquet in object storage.",
    card: "Transactions, indexes, and table services on open files, readable by every major engine.",
  },
  {
    id: "ai-native-storage",
    tone: "storage",
    name: "AI-native storage",
    hero: "VECTOR, BLOB, and VARIANT columns, with nearest-neighbor search in SQL.",
    card: "Embeddings, files, and JSON as column types, from ingestion to search.",
  },
  {
    id: "agentic-features",
    tone: "agentic",
    name: "Agentic features",
    hero: "An MCP server over guarded, read-only SQL, and skills that help design tables.",
    card: "Agents query your tables over MCP. Skills help engineers design them.",
  },
  {
    id: "full-stack",
    tone: "stack",
    name: "The full stack",
    hero: "Helm charts for Trino, the agent gateway, and open-weight models.",
    card: "Helm charts and a one-command quickstart for any Kubernetes cluster.",
  },
];

export const ADOPTERS = [
  { name: "Uber", logo: "/assets/images/powers/uber.png" },
  { name: "Amazon", logo: "/assets/images/powers/amazon.png" },
  { name: "ByteDance", logo: "/assets/images/powers/bytedance.png" },
  { name: "Walmart", logo: "/assets/images/powers/walmart.png" },
  { name: "Robinhood", logo: "/assets/images/powers/robinhood.png" },
  { name: "Zendesk", logo: "/assets/images/powers/zendesk.png" },
  { name: "GE Aviation", logo: "/assets/images/powers/GE_aviation.png" },
  { name: "Disney+ Hotstar", logo: "/assets/images/powers/disney_hotstar.png" },
  { name: "Alibaba", logo: "/assets/images/powers/alibaba.png" },
  { name: "Huawei", logo: "/assets/images/powers/huawei.png" },
  { name: "Bilibili", logo: "/assets/images/powers/bilibili.png" },
  { name: "Udemy", logo: "/assets/images/powers/udemy.png" },
];

export const ECOSYSTEM = [
  {
    title: "File formats",
    items: [
      { name: "Parquet", icon: ParquetIcon },
      { name: "ORC", icon: OrcIcon },
      { name: "Avro", icon: AvroIcon },
      { name: "HFile", icon: HadoopIcon },
      { name: "Lance", text: "LANCE" },
      { name: "Vortex", text: "VTX" },
    ],
  },
  {
    title: "Table formats",
    items: [
      { name: "Hudi native", icon: HudiIcon },
      { name: "Apache Iceberg", text: "ICE" },
      { name: "Hive-style", icon: HiveIcon },
    ],
  },
  {
    title: "Ingestion",
    items: [
      { name: "Kafka", icon: KafkaIcon },
      { name: "Pulsar", icon: PulsarIcon },
      { name: "Debezium", icon: DebeziumIcon },
      { name: "Flink CDC", icon: FlinkIcon },
      { name: "PostgreSQL", icon: PostgresIcon },
      { name: "MySQL", icon: MySqlIcon },
      { name: "Cloud storage", icon: S3Icon },
    ],
  },
  {
    title: "Catalogs",
    items: [
      { name: "Hive Metastore", icon: HiveIcon },
      { name: "AWS Glue", icon: GlueIcon },
      { name: "BigQuery", icon: BigQueryIcon },
      { name: "Unity Catalog", icon: DatabricksIcon },
      { name: "DataHub", icon: DatahubIcon },
      { name: "Apache Polaris", text: "POL" },
      { name: "Apache XTable", icon: XTableIcon },
    ],
  },
  {
    title: "Engines",
    wide: true,
    items: [
      { name: "Spark", icon: SparkIcon },
      { name: "Flink", icon: FlinkIcon },
      { name: "Trino", icon: TrinoIcon },
      { name: "Presto", icon: PrestoIcon },
      { name: "Athena", icon: AthenaIcon },
      { name: "BigQuery", icon: BigQueryIcon },
      { name: "StarRocks", icon: StarRocksIcon },
      { name: "Doris", icon: DorisIcon },
      { name: "Ray", icon: RayIcon },
      { name: "Daft", icon: DaftIcon },
      { name: "Redshift", icon: RedshiftIcon },
      { name: "ClickHouse", icon: ClickHouseIcon },
    ],
  },
];

export const DATABASE_FEATURES = [
  {
    icon: "trend",
    title: "Incremental processing",
    body: "Read only the records that changed since a given commit, then feed them to the next job as a stream or a batch.",
    to: "/docs/use_cases",
  },
  {
    icon: "edit",
    title: "Updates and deletes",
    body: "Upserts and deletes by record key. Late, duplicate, and out-of-order records merge correctly. Schemas evolve in place.",
    to: "/docs/write_operations",
  },
  {
    icon: "lock",
    title: "ACID and concurrency",
    body: "Atomic commits and snapshot isolation. Non-blocking concurrency control lets multiple writers commit to one table.",
    to: "/docs/concurrency_control",
  },
  {
    icon: "layers",
    title: "Indexes",
    body: "Record-level, secondary, bloom, and expression indexes live in the metadata table, so writes and point lookups skip full scans.",
    to: "/docs/indexes",
  },
  {
    icon: "gear",
    title: "Table services",
    body: "Compaction, clustering, cleaning, and file sizing run inline or as separate jobs, so small files don't pile up.",
    to: "/docs/compaction",
  },
  {
    icon: "history",
    title: "Time travel",
    body: "Query a table as of any commit, roll back a bad write, and audit every change on the timeline.",
    to: "/docs/timeline",
  },
];

export const AI_PIPELINE = [
  {
    icon: "database",
    title: "Declare the columns",
    body: "VECTOR(768) for embeddings, BLOB for images and PDFs, VARIANT for JSON. They're ordinary columns in CREATE TABLE.",
  },
  {
    icon: "fileUp",
    title: "Ingest files as rows",
    body: "Hudi Streamer picks up new PDFs, images, and audio from object storage and writes each file as a row.",
  },
  {
    icon: "network",
    title: "Embed on write",
    body: "An embedding transformer calls any OpenAI-compatible endpoint during ingestion, including a model in your own cluster.",
  },
  {
    icon: "search",
    title: "Search with SQL",
    body: "hudi_vector_search() returns the k nearest rows. read_blob() fetches bytes only for the rows you keep. No second copy of the data.",
  },
];

export const STACK_FEATURES = [
  {
    icon: "server",
    title: "Trino with the Hudi connector",
    body: "Built from the Hudi repo. Points at your Hive Metastore or AWS Glue, and your S3 or GCS buckets.",
  },
  {
    icon: "bolt",
    title: "Spark on Kubernetes",
    body: "Writers and table services run as Spark jobs through the Apache Spark Kubernetes Operator.",
  },
  {
    icon: "box",
    title: "Open-weight models",
    body: "The gateway defaults to Ollama. An optional vLLM chart serves Qwen3-8B behind an OpenAI-compatible API.",
  },
];

export const WHY_HUDI = [
  {
    icon: "chart",
    title: "Runs at petabyte scale",
    body: "In production at Uber, Walmart, ByteDance/TikTok, Amazon, Robinhood, Zendesk, GE Aviation, Peloton, and JD.com.",
  },
  {
    icon: "flow",
    title: "Run it yourself",
    body: "Storage, indexes, connectors, the agent gateway, and the charts are all Apache 2.0. No enterprise edition.",
  },
  {
    icon: "refresh",
    title: "Built for data that changes",
    body: "Merge-on-read, record-level indexes, and incremental reads keep tables fresh without rewriting them.",
  },
  {
    icon: "bot",
    title: "Ready for agents",
    body: "Agents query your tables over MCP through guarded SQL, with models running in your own cluster or a hosted API.",
  },
];

export const FIRSTS = [
  { year: "2017", title: "Transactional updates on the lake" },
  { year: "2017", title: "Merge-on-read tables" },
  { year: "2017", title: "Incremental queries" },
  { year: "2022", title: "Multi-modal indexing" },
  { year: "2023", title: "Record-level index" },
  { year: "2024", title: "Non-blocking concurrency control" },
];

export const COMMUNITY_LINKS = [
  { label: "Slack", href: originalSlackUrl },
  { label: "GitHub", href: "https://github.com/apache/hudi" },
  { label: "Mailing list", href: "mailto:dev-subscribe@hudi.apache.org?Subject=SubscribeToHudi" },
  { label: "YouTube", href: "https://www.youtube.com/@apachehudi" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/apache-hudi/" },
  { label: "X", href: "https://x.com/ApacheHudi" },
];
