import { type NextRequest, NextResponse } from "next/server"

const mockOutfits = [
  {
    id: "1",
    name: "Brown Jacket",
    image: "https://cdn.jsdelivr.net/gh/anserdev/virtual-closet@main/jacket.png",
    category: "tops",
    tags: ["casual", "warm"],
    weather: ["cool", "cold"],
    events: ["casual", "work"],
    colors: ["brown"],
    liked: true,
  },
  {
    id: "2",
    name: "Black Shoes",
    image: "https://cdn.jsdelivr.net/gh/anserdev/virtual-closet@main/shoe.png",
    category: "shoes",
    tags: ["formal", "versatile"],
    weather: ["any"],
    events: ["work", "formal", "date"],
    colors: ["black"],
    liked: false,
  },
  {
    id: "3",
    name: "Casual Outfit",
    image: "https://cdn.jsdelivr.net/gh/anserdev/virtual-closet@main/outfit.png",
    category: "tops",
    tags: ["casual", "comfortable"],
    weather: ["warm"],
    events: ["casual", "weekend"],
    colors: ["blue", "white"],
    liked: true,
  },
]

export async function GET() {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  return NextResponse.json({
    success: true,
    outfits: mockOutfits,
  })
}

export async function POST(request: NextRequest) {
  try {
    const outfitData = await request.json()

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 600))

    const newOutfit = {
      id: Date.now().toString(),
      ...outfitData,
      liked: false,
    }

    return NextResponse.json({
      success: true,
      outfit: newOutfit,
    })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create outfit" }, { status: 500 })
  }
}
