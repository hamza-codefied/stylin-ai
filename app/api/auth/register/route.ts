import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const userData = await request.json()

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock validation
    const { firstName, lastName, email, password, phone, dateOfBirth } = userData

    if (!firstName || !lastName || !email || !password) {
      return NextResponse.json({ error: "Required fields are missing" }, { status: 400 })
    }

    if (password.length < 8) {
      return NextResponse.json({ error: "Password must be at least 8 characters" }, { status: 400 })
    }

    // Mock successful registration
    return NextResponse.json({
      success: true,
      user: {
        id: Date.now().toString(),
        firstName,
        lastName,
        email,
        phone,
        dateOfBirth,
      },
      token: "mock-jwt-token",
    })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
