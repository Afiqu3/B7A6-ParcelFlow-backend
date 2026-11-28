import z from "zod";

const ChatMessageSchema = z
	.object({
		role: z.enum(["user", "assistant"]),
		content: z.string().trim().min(1).max(1200),
	})
	.strict();

const ChatRequestSchema = z
	.object({
		messages: z.array(ChatMessageSchema).min(1).max(12),
	})
	.strict()
	.refine(
		({ messages }) => messages[messages.length - 1]?.role === "user",
		"The last message must be from the user.",
	);

export const AiValidation = {
	ChatRequestSchema,
};
