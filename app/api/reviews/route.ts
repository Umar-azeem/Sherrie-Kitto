import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { Review } from "@/models/Review";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, cityState, email, rating, comment } = body ?? {};

    if (!name || !cityState || !email || !rating || !comment) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    if (typeof rating !== "number" || rating < 1 || rating > 5) {
      return NextResponse.json({ error: "Rating must be between 1 and 5" }, { status: 400 });
    }
    if (typeof comment !== "string" || !comment.trim()) {
      return NextResponse.json({ error: "Comment is required" }, { status: 400 });
    }

    await connectToDatabase();
    const review = await Review.create({
      name,
      cityState,
      email,
      rating,
      comment: comment.trim(),
    });

    // 🔍 VERIFY — log the full saved doc so you can see comment made it through
    console.log("✅ Saved review doc:", JSON.stringify(review, null, 2));

    return NextResponse.json(
      {
        success: true,
        review: {
          _id: review._id,
          name: review.name,
          cityState: review.cityState,
          rating: review.rating,
          comment: review.comment,
          createdAt: review.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error("❌ POST /api/reviews error:", err);
    return NextResponse.json(
      { error: "Something went wrong", details: err.message },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await connectToDatabase();
    const reviews = await Review.find({})
      .sort({ createdAt: -1 })
      .select("name cityState rating comment createdAt")
      .lean();

    return NextResponse.json({ reviews });
  } catch (err: any) {
    console.error("❌ GET /api/reviews error:", err);
    return NextResponse.json(
      { error: "Something went wrong fetching reviews" },
      { status: 500 }
    );
  }
}