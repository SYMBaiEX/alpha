import deployments from "@repo/deployment/deployments.json" with { type: "json" };

export const messagingDefines = {
  __ALPHA_PRODUCTION_CLOUD__: JSON.stringify(deployments.production.cloud),
};
