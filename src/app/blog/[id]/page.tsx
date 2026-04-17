import { notFound } from "next/navigation";

const posts = [
  {
    id: "1",
    title: "First Blog",
    content: `Starting your journey in web development can feel overwhelming, but it is also one of the most exciting experiences. When you begin, everything from HTML tags to JavaScript functions may seem confusing. However, consistency is the key.

Spend time understanding the basics like HTML structure, CSS styling, and simple JavaScript logic. Build small projects and experiment with your ideas. Over time, you will notice your confidence growing.

Remember, every expert was once a beginner. Keep learning, stay curious, and don’t be afraid to make mistakes.`
  },
  {
    id: "2",
    title: "Second Blog",
    content: `Next.js has become one of the most popular frameworks for building modern web applications. It provides powerful features like server-side rendering, static site generation, and file-based routing.

One of the best things about Next.js is its simplicity. You don’t need to configure everything manually. Just create files inside the app folder, and Next.js handles routing automatically.

If you combine Next.js with Tailwind CSS, you can build beautiful and responsive UI designs quickly. This combination is widely used by developers today.`
  },
  {
    id: "3",
    title: "Third Blog",
    content: `Tailwind CSS is a utility-first CSS framework that helps you design faster without writing custom CSS. Instead of creating separate stylesheets, you use predefined classes directly in your HTML or JSX.

This approach improves productivity and keeps your code consistent. You can easily build responsive layouts, adjust spacing, and control typography.

At first, Tailwind might look confusing because of the class names, but once you practice, it becomes very intuitive and powerful.`
  },
  {
    id: "4",
    title: "Fourth Blog",
    content: `Building projects is one of the best ways to learn programming. Instead of only watching tutorials, try creating something on your own. Even a small project can teach you a lot.

For example, you can build a blog app, a to-do list, or a portfolio website. These projects will help you understand real-world problems and improve your problem-solving skills.

Also, don’t hesitate to break things and fix them. Debugging is a big part of becoming a good developer.`
  },
  {
    id: "5",
    title: "Fifth Blog",
    content: `As a developer, learning never stops. Technology is constantly evolving, and new tools and frameworks are released frequently. Staying updated is important, but it can also feel overwhelming.

Instead of trying to learn everything, focus on mastering the fundamentals. Once your basics are strong, learning new technologies becomes much easier.

Create a learning plan, practice daily, and track your progress. Small improvements every day lead to big results over time.`
  },
  {
    id: "6",
    title: "Sixth Blog",
    content: `Consistency is more important than intensity when it comes to learning coding. You don’t need to study for 10 hours a day. Even 1–2 hours of focused learning daily can make a huge difference.

Set realistic goals and avoid burnout. Take breaks when needed and maintain a healthy balance between learning and rest.

Celebrate your progress, no matter how small it is. Every step forward counts and brings you closer to your goal of becoming a skilled developer.`
  },
];

export default async function BlogDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const post = posts.find((p) => p.id === id);

  if (!post) return notFound();

  return (
    <div className="max-w-3xl mx-auto">
      <br />
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      <p className="text-gray-600 leading-relaxed whitespace-pre-line">
        {post.content}
      </p>
    </div>
  );
}