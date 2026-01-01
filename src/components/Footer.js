export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-6 text-center">
      <p>
        © {new Date().getFullYear()} John Doe. All rights reserved.  
        <a href="https://github.com" className="text-blue-500 hover:underline ml-1">
          GitHub
        </a>
      </p>
    </footer>
  );
}
