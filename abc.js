async function githubRequest(endpoint: string, options: RequestInit = {}) {
  const token = "";
  if (!token) {
    throw new Error(
      "GITHUB_TOKEN environment variable is not set. Please provide a valid GitHub PAT.",
    );
  }
