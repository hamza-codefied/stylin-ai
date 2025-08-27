import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800))

    // Mock validation
    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 })
    }

    if (email === "user@example.com" && password === "password123") {
      return NextResponse.json({
        success: true,
        user: {
          id: "1",
          firstName: "John",
          lastName: "Doe",
          email: email,
          phone: "+1 (555) 123-4567",
        },
        token: "mock-jwt-token",
      })
    }

    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
