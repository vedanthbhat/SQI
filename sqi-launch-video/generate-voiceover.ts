/**
 * SQI Launch Video — ElevenLabs Voiceover Generator
 *
 * Generates scene-by-scene narration audio using ElevenLabs TTS.
 * Run: node --strip-types generate-voiceover.ts
 *
 * Requires: ELEVENLABS_API_KEY environment variable
 */

import { writeFileSync, mkdirSync, existsSync } from "fs";

const API_KEY = process.env.ELEVENLABS_API_KEY;
if (!API_KEY) {
  console.error("Error: ELEVENLABS_API_KEY environment variable is required");
  process.exit(1);
}

// Voice ID - "Roger" (laid-back, casual, resonant male voice)
const VOICE_ID = "CwhRBWXzGAHq8TQ4Fs17"; // Roger

// Scene narration scripts
const SCENES = [
  {
    id: "scene-01-hook",
    text: "A 4.7 star restaurant. Thousands of glowing reviews. Sounds perfect, right? But what if that rating is hiding something? What if the food is great, but you'll wait forty minutes for your table? What if the reviews are old, and nobody's checked in months?",
  },
  {
    id: "scene-02-solution",
    text: "Introducing SQI. Service Quality Intelligence. A measurement system that goes beyond star ratings to evaluate what actually happens inside a business.",
  },
  {
    id: "scene-03-features",
    text: "SQI evaluates eight weighted dimensions: Food Quality, Service, Operational Reliability, Consistency, Value, Trust, Accessibility, and Recovery. Each scored with deterministic math. No AI black boxes.",
  },
  {
    id: "scene-04-data",
    text: "Take Trishna in Mumbai. Platform rating: 4.3 stars. SQI score: 92 out of 100. It's a no-frills seafood institution where culinary consistency and order speed are near-flawless. The rating undersells it. SQI tells the real story.",
  },
  {
    id: "scene-05-cities",
    text: "Starting with 66 calibrated properties across Mumbai, Delhi, Bangalore, and Goa. Restaurants and hotels, scored and ranked with evidence-based methodology.",
  },
  {
    id: "scene-06-cta",
    text: "Know the quality behind the rating. SQI. Service Quality Intelligence.",
  },
];

const OUTPUT_DIR = "public/voiceover/full-narration";

async function generateSceneAudio(scene: { id: string; text: string }): Promise<Buffer> {
  console.log(`Generating: ${scene.id}...`);

  const response = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
    {
      method: "POST",
      headers: {
        "xi-api-key": API_KEY!,
        "Content-Type": "application/json",
        Accept: "audio/mpeg",
      },
      body: JSON.stringify({
        text: scene.text,
        model_id: "eleven_turbo_v2",
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.75,
          style: 0.3,
          use_speaker_boost: true,
        },
      }),
    }
  );

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`ElevenLabs API error for ${scene.id}: ${response.status} - ${errorText}`);
  }

  return Buffer.from(await response.arrayBuffer());
}

async function concatenateAudioFiles(buffers: Buffer[]): Promise<Buffer> {
  // Simple concatenation - works for MP3 files
  // For production, use ffmpeg to properly concatenate with crossfades
  return Buffer.concat(buffers);
}

async function main() {
  console.log("🎙️  SQI Launch Video — Voiceover Generator");
  console.log("─".repeat(50));

  // Create output directory
  if (!existsSync(OUTPUT_DIR)) {
    mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  const buffers: Buffer[] = [];

  for (const scene of SCENES) {
    try {
      const buffer = await generateSceneAudio(scene);
      buffers.push(buffer);

      // Also save individual scene files
      writeFileSync(`${OUTPUT_DIR}/${scene.id}.mp3`, buffer);
      console.log(`  ✓ ${scene.id} (${(buffer.length / 1024).toFixed(1)} KB)`);
    } catch (error: any) {
      console.error(`  ✗ ${scene.id}: ${error.message}`);
      process.exit(1);
    }
  }

  // Concatenate all scenes into a single narration file
  const fullNarration = await concatenateAudioFiles(buffers);
  writeFileSync(`${OUTPUT_DIR}/full-narration.mp3`, fullNarration);

  console.log("─".repeat(50));
  console.log(`✅ Full narration: ${(fullNarration.length / 1024).toFixed(1)} KB`);
  console.log(`📁 Output: ${OUTPUT_DIR}/`);
  console.log("\nFiles generated:");
  console.log(`  - full-narration.mp3 (combined)`);
  for (const scene of SCENES) {
    console.log(`  - ${scene.id}.mp3 (individual)`);
  }
}

main().catch(console.error);
