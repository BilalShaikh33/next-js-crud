"use client";

import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Students() {
  const [data, setData] = useState([]);

  useEffect(() => {
    async function apiFetch() {
      try {
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/users"
        );
        setData(response.data);
      } catch (err) {
        console.log(err);
      }
    }

    apiFetch();
  }, []);

  return (
    <>
      <h1>Api Call</h1>
      {data.map((student) => (
        <h2 key={student.id}>
          Student Name: {student.name}
          <button type="button">
            <Link href={`/students/${student.id}`}>Details</Link>
          </button>
        </h2>
      ))}
    </>
  );
}
