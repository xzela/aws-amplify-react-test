"use client";

import { Amplify } from "aws-amplify";
import outputs from "@/amplify_outputs.json";

// Runs once in the browser so client components can call Amplify APIs.
Amplify.configure(outputs, { ssr: true });

export default function ConfigureAmplify() {
  return null;
}
