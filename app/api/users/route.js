import { NextResponse } from "next/server";

const user = [
  {
    name: "Ali",
    email: "new@yopmail.com",
  },
  {
    name: "Tiger",
    email: "new@yopmail.com",
  },
  {
    name: "Meh",
    email: "new@yopmail.com",
  },
];

export async function GET() {
  return NextResponse.json({
    success: true,
    message: "Get First Api",
    data: user,
  });
}

export async function POST(request) {
  const body = await request.json();

  user.push(body);

  return NextResponse.json({
    success: true,
    message: "User Added Successfully",
    data: body,
  });
}

// export async function POST(request) {
//   const body = await request.json();

//   return NextResponse.json({
//     success: true,
//     message: "User Added Successfully",
//     data: body,
//   });
// }

export async function PUT(request) {
  const body = await request.json();

  return NextResponse.json({
    success: true,
    message: "User Updated Successfully",
    updatedData: body,
  });
}

export async function DELETE() {
  return NextResponse.json({
    success: true,
    message: "User Deleted Successfully",
  });
}
