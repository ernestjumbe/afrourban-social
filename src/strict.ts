// Strict props: Remotion 4 only *warns* when render props don't match a schema and
// renders anyway. Root.tsx calls assertProps() in every calculateMetadata, so bad
// JSON stops the render with a list of the failing fields instead of a broken card.
import { z } from "zod";

// Required on-screen text: must contain a visible character and fit its layout.
// Caps are estimates from each template's font sizes; tune them in Studio.
export const text = (max: number) =>
  z
    .string()
    .regex(/\S/, "must not be empty")
    .max(max, `must be at most ${max} characters`);

// "" = no photo. Otherwise a file in public/photos/ or an https URL.
export const photoRef = z
  .string()
  .regex(
    /^$|^https:\/\/\S+$|^photos\/\S+\.(jpe?g|png|webp)$/i,
    'must be "", an https:// URL or photos/<file>.jpg|png|webp',
  );

// "" = no music. Otherwise a file in public/audio/ or an https URL.
export const musicRef = z
  .string()
  .regex(
    /^$|^https:\/\/\S+$|^audio\/\S+\.(mp3|m4a|aac|wav)$/i,
    'must be "", an https:// URL or audio/<file>.mp3|m4a|aac|wav',
  );

export const assertProps = (
  schema: z.ZodType,
  props: unknown,
  compositionId: string,
) => {
  const result = schema.safeParse(props);
  if (!result.success) {
    const issues = result.error.issues
      .map(
        (issue) =>
          `  - ${issue.path.length === 0 ? "(root)" : issue.path.map(String).join(".")}: ${issue.message}`,
      )
      .join("\n");
    throw new Error(
      `Props for "${compositionId}" are invalid, nothing was rendered:\n${issues}`,
    );
  }
};
