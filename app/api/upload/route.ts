import { NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";

export async function POST(
  request: Request
) {
  try {
    const body =
      await request.json();

    const uploadedImage =
      await cloudinary.uploader.upload(
        body.image,
        {
          folder: "portfolio",
        }
      );

    return NextResponse.json({
      url:
        uploadedImage.secure_url,
    });
  } catch (error: any) {
    console.log(
      "CLOUDINARY ERROR:",
      error
    );

    return NextResponse.json(
      {
        error:
          error.message ||
          "Image upload failed",
      },
      { status: 500 }
    );
  }
}