export interface APISpaceRules {
  spaceId: string;
  enabled: boolean;
  rules: string[];
}

export const SPACE_RULES_MAX = 16;
export const SPACE_RULE_MAX_LENGTH = 300;
