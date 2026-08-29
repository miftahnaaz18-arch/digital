/**
 * CampusAI multi-agent architecture.
 * External providers are intentionally adapters: no fake API connection is claimed.
 */
export const agents = {
  intent: "Intent Analysis Agent",
  student: "Student Agent",
  attendance: "Attendance Agent",
  exam: "Exam Agent",
  fee: "Fee Agent",
  policy: "Policy Agent",
  review: "Review Agent",
  autogen: "AutoGen Coordinator",
  crewai: "CrewAI Workflow"
};

export const providers = {
  ollama: {status:"adapter-ready", purpose:"Local LLM inference"},
  langchain: {status:"adapter-ready", purpose:"Chains, tools and retrieval"},
  pinecone: {status:"adapter-ready", purpose:"Policy vector search / RAG"},
  autogen: {status:"concept-ready", purpose:"Agent coordination"},
  crewai: {status:"concept-ready", purpose:"Task/workflow orchestration"}
};

export function routeIntent(question){
  const q=question.toLowerCase();
  if(q.includes("attendance")) return "attendance";
  if(q.includes("exam")) return "exam";
  if(q.includes("fee")||q.includes("payment")) return "fee";
  if(q.includes("policy")||q.includes("rule")||q.includes("requirement")) return "policy";
  return "student";
}
