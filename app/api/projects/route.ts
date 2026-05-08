import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const projects =
      await prisma.project.findMany({
        orderBy: {
          createdAt: "desc",
        },
      });

    return NextResponse.json(projects);
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        error: "Failed to fetch projects",
      },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest
) {
  try {
    const body = await request.json();

    const project =
      await prisma.project.create({
        data: {
          title: body.title,
          description:
            body.description,

          techStack:
            body.techStack,

          githubUrl:
            body.githubUrl,

          liveUrl:
            body.liveUrl,

          imageUrl:
            body.imageUrl,

          featured:
            body.featured,
        },
      });

    return NextResponse.json(
      project,
      { status: 201 }
    );
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        error:
          "Failed to create project",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request
) {
  try {
    const { id } =
      await request.json();

    await prisma.project.delete({
      where: { id },
    });

    return NextResponse.json({
      message:
        "Project deleted",
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        error:
          "Failed to delete project",
      },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: Request
) {
  try {
    const body =
      await request.json();

    const updatedProject =
      await prisma.project.update({
        where: {
          id: body.id,
        },

        data: {
          title: body.title,

          description:
            body.description,

          techStack:
            body.techStack,

          githubUrl:
            body.githubUrl,

          liveUrl:
            body.liveUrl,

          imageUrl:
            body.imageUrl,

          featured:
            body.featured,
        },
      });

    return NextResponse.json(
      updatedProject
    );
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        error:
          "Failed to update project",
      },
      { status: 500 }
    );
  }
}