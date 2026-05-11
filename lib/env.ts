import {z} from "zod";

const envSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url().optional(),
  NEXT_PUBLIC_API_BASE_URL: z.string().url().optional(),
  NEXT_PUBLIC_APP_ENV: z.enum(["development", "staging", "production"]).optional(),
});

const parsedEnv = envSchema.safeParse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
  NEXT_PUBLIC_APP_ENV: process.env.NEXT_PUBLIC_APP_ENV,
});

if (!parsedEnv.success) {
  console.warn("Invalid public environment configuration", parsedEnv.error.flatten().fieldErrors);
}

const data = parsedEnv.success ? parsedEnv.data : {};

export const env = {
  siteUrl: data.NEXT_PUBLIC_SITE_URL ?? null,
  apiBaseUrl: data.NEXT_PUBLIC_API_BASE_URL ?? "https://api.yadino.local",
  appEnv: data.NEXT_PUBLIC_APP_ENV ?? "development",
};
