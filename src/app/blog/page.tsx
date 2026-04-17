import Link from "next/link";

const posts = [
  { id: "1", title: "First Blog", desc: "This is first post" },
  { id: "2", title: "Second Blog", desc: "This is second post" },
  { id: "3", title: "Third Blog", desc: "This is third post" },
  { id: "4", title: "Fourth Blog", desc: "This is fourth post" },
  { id: "5", title: "Fifth Blog", desc: "This is fifth post" },
  { id: "6", title: "Sixth Blog", desc: "This is sixth post" },
];

export default function Blog() {
  return (
    <div>
      <br />
      <h1 className="text-3xl font-bold mb-6 text-center text-orange-600">Blog</h1>

      <div className="grid md:grid-cols-3 gap-6">
        {posts.map((post) => (
          <div key={post.id} className="p-6 bg-white shadow rounded-xl">
            <h2 className="text-xl font-semibold">{post.title}</h2>
            <p className="text-gray-600 my-2">{post.desc}</p>

            <Link href={`/blog/${post.id}`} className="text-blue-600">
              Read More →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}