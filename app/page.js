import Link from "next/link";
import "./page.css";

export default function Home() {

  return (
    <div className="page">
      <h1>
        welcome to fake posts app
      </h1>

      <button>
        <Link href="/posts">
          posts
        </Link>
      </button>
    </div>
  );
}
