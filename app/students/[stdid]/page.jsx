import { notFound } from "next/navigation";

export default async function StudentDetails({ params }) {
  const { stdid } = await params;
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/users/${stdid}`
  );

  if (!response.ok) {
    notFound();
  }

  const student = await response.json();

  return (
    <>
      <h1>Student Details</h1>
      <h2>{student.name}</h2>
      <h2>{student.email}</h2>
      <h2>{student.phone}</h2>
      <h2>{student.website}</h2>
    </>
  );
}
