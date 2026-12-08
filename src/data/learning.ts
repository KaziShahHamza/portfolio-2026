export interface LearningTopic {
  name: string;
  focus: string;
  progress?: number;
}

export const LEARNING_RADAR = {
  fileName: "config/learning.json",
  updatedAt: "2026-12",
  currentlyLearning: [
    {
      name: "System Design",
      focus: "Caching strategies, load balancing, queues & scalable API architecture",
      progress: 65,
    },
    {
      name: "Docker",
      focus: "Multi-stage container builds, Compose workflows & reproducible deployments",
      progress: 70,
    },
    {
      name: "AI Agents",
      focus: "Tool calling, structured outputs & evaluation loops with Gemini / LLMs",
      progress: 60,
    },
  ] satisfies LearningTopic[],
  plannedToLearn: [
    {
      name: "AWS",
      focus: "ECS, S3, CloudFront, IAM & production cloud networking",
    },
    {
      name: "GraphQL",
      focus: "Type-safe schemas, federation & efficient client caching",
    },
    {
      name: "Rust",
      focus: "Memory safety, ownership model & high-performance CLI tooling",
    },
  ] satisfies LearningTopic[],
} as const;
