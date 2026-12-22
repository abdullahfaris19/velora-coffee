import sharp from "sharp";

const input = "docs/velora-preview.png";
const output = "public/og-image.jpg";

async function generateOGImage() {
  try {
    await sharp(input)
      .resize(1200, 630, {
        fit: "contain",
        background: "#F9F6F2",
      })
      .jpeg({
        quality: 85,
        mozjpeg: true,
      })
      .toFile(output);

    console.log("Social preview image generated successfully!");
  } catch (error) {
    console.error("Image generation failed:", error);
    process.exitCode = 1;
  }
}

generateOGImage();