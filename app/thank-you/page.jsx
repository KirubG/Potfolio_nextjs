"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ThankYouPage() {
  const router = useRouter();
  const [seconds, setSeconds] = useState(10);

  useEffect(() => {
    if (seconds === 0) {
      router.push("/");
      return;
    }

    const timer = setTimeout(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [seconds, router]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-primary-200 via-transparent to-primary-300">
      <div className="bg-black/80 p-10 rounded-3xl shadow-lg text-center max-w-lg">
        <h1 className="text-3xl font-bold text-white mb-4">✅ Thank You!</h1>
        <p className="text-lg text-gray-300 mb-2">
          Your message has been sent successfully.
        </p>
        <p className="text-lg text-gray-400">
          Redirecting in{" "}
          <span className="font-semibold text-blue-400">{seconds}</span>{" "}
          seconds...
        </p>
      </div>
    </div>
  );
}
