export interface ChatTurn {
  role: "user" | "assistant";
  text: string;
}

export interface GenerateInput {
  system: string;
  turns: ChatTurn[];
  schema: object;
  signal: AbortSignal;
}

/** Returns the AI's raw text (JSON matching the schema), or throws. */
export type Generate = (input: GenerateInput) => Promise<string>;
