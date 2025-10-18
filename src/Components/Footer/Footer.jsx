import React from "react";

export default function Footer() {
  return (
    <>
      <footer className="fixed bottom-0 left-0 w-full p-4 bg-gray-900 border-t border-gray-200 shadow-sm flex items-center justify-between">
        <span className="text-sm text-gray-500 sm:text-center">
          © 2023{" "}
          <a href="https://flowbite.com/" className="hover:underline">
            Flowbite™
          </a>
          . All Rights Reserved.
        </span>
      </footer>
    </>
  );
}
